import type { Meta, StoryObj } from '@storybook/react-vite'
import { CalendarIcon, ChevronLeftIcon, ChevronRightIcon, DownloadIcon, FileTextIcon, GaugeIcon, ImageIcon, InfoIcon, LogOutIcon, PlusIcon, SettingsIcon, ShareIcon, ShieldCheckIcon, SparklesIcon, TableIcon, TrashIcon } from '@verogic/icons'
import { Triangle, Type } from 'lucide-react'
import { type ReactNode, useRef, useState } from 'react'
import { toast } from 'sonner'
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogTitle, AlertDialogTrigger,
  Avatar, AvatarFallback, Badge, Button, Calendar, Card, Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger,
  Field, Input, Label, NumberInput, SaveStatus, Select, SelectContent, SelectItem, SelectTrigger, SelectValue, Separator, Slider,
  PresenceGroup, SortableHandle, SortableList, Textarea, Toaster, ToggleGroup, ToggleGroupItem,
} from '@verogic/react'
import { cn } from '@verogic/react'

/**
 * Ennegic (today Spoony) is a daily energy tracker built on Spoon Theory: people note the spoons they woke up with,
 * plan and record the spoons each activity takes or gives, rate scales such as pain, and write notes. These stories
 * rebuild its screens with verogic components only, on a phone, with the data of one day.
 */
const meta = {
  title:      'Apps/Ennegic',
  parameters: { density: 'mob', layout: 'centered' },
  globals:    { product: 'verogic' },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

/** What an activity does to the day's spoons, or what kind of row it is. */
type ActivityType = 'takes' | 'gives' | 'numeric' | 'note'

/** One activity of the day, with the spoons planned (estimated) and spent or gained (used). */
interface CountedActivity {
  id:        string
  label:     string
  type:      'takes' | 'gives'
  estimated: number | null
  used:      number | null
}

/** One row of the activities editor. */
interface ActivitySetting {
  id:     string
  label:  string
  type:   ActivityType
  detail: string
}

const DAY_ACTIVITIES: CountedActivity[] = [
  { id: 'getReady', label: 'Get ready', type: 'takes', estimated: 1, used: 1 },
  { id: 'cook', label: 'Cook', type: 'takes', estimated: 2, used: 3 },
  { id: 'relax', label: 'Relax / meditation / nap', type: 'gives', estimated: 1, used: 2 },
]

const LOGGED_DAYS = [
  { date: new Date(2026, 11, 6), wokeWith: 12, left: 6 },
  { date: new Date(2026, 11, 5), wokeWith: 10, left: 1 },
  { date: new Date(2026, 11, 3), wokeWith: 9, left: -2 },
]

const SECTIONS: { title: string, items: ActivitySetting[] }[] = [
  { title: 'Scales', items: [{ id: 'pain', label: 'Pain 0-10', type: 'numeric', detail: 'Max 10' }, { id: 'fatigue', label: 'Fatigue 0-10', type: 'numeric', detail: 'Max 10' }] },
  {
    title: 'Activities',
    items: [
      { id: 'getReady', label: 'Get ready', type: 'takes', detail: '1 · 1' },
      { id: 'cook', label: 'Cook', type: 'takes', detail: '2 · 2' },
      { id: 'shower', label: 'Shower', type: 'takes', detail: '1 · 1' },
      { id: 'relax', label: 'Relax / meditation / nap', type: 'gives', detail: '1 · 1' },
      { id: 'journal', label: 'Journal', type: 'gives', detail: '1 · 1' },
    ],
  },
  { title: 'Notes', items: [{ id: 'wokeUpFeel', label: 'How did I wake up?', type: 'note', detail: 'Text' }, { id: 'need', label: 'What do I need?', type: 'note', detail: 'Text' }] },
]

const TODAY = new Date(2026, 11, 6)
const DAY_FORMAT = new Intl.DateTimeFormat('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })

/**
 * A 390 by 844 phone frame for the stories.
 *
 * @param props - The screen content.
 * @returns The frame.
 */
function Phone ({ children }: { children: ReactNode }) {
  return <div className='mx-auto flex h-[844px] w-[390px] flex-col overflow-hidden rounded-[44px] border bg-background text-base shadow-lg'>{children}</div>
}

/**
 * The app header: the wordmark, the save state and the screen actions.
 *
 * @param props - The actions at the end of the header.
 * @returns The header.
 */
function AppHeader ({ children }: { children?: ReactNode }) {
  return (
    <header className='flex h-16 shrink-0 items-center gap-2 border-b px-4 pt-2'>
      <span className='font-display text-lg font-bold text-brand-text'>ennegic</span>
      <SaveStatus state='saved' className='me-auto' />
      {children}
    </header>
  )
}

/**
 * The glyph of an activity type: a falling triangle for spoons it takes, a rising one for spoons it gives, a gauge
 * for a scale and a T for a note.
 *
 * @param props - The type.
 * @returns The glyph.
 */
function ActivityGlyph ({ type }: { type: ActivityType }) {
  const glyphs: Record<ActivityType, ReactNode> = {
    takes:   <Triangle className='size-4 rotate-180 fill-current text-warning' aria-label='Takes spoons' />,
    gives:   <Triangle className='size-4 fill-current text-success' aria-label='Gives spoons' />,
    numeric: <GaugeIcon size={16} aria-label='Scale' />,
    note:    <Type className='size-4 text-muted-foreground' aria-label='Note' />,
  }

  return <span className='flex size-7 shrink-0 items-center justify-center rounded-md bg-muted'>{glyphs[type]}</span>
}

/**
 * The tone of a spoon balance.
 *
 * @param value - The balance.
 * @returns Red below 0, amber at 2 or less, green otherwise.
 */
function balanceTone (value: number): string {
  if (value < 0) return 'text-destructive'

  return value <= 2 ? 'text-warning' : 'text-success'
}

/**
 * The sticky balance card: the spoons of the morning, the planned balance and the spoons left.
 *
 * @param props - The three numbers.
 * @returns The card.
 */
function BalanceCard ({ wokeWith, planned, left }: { wokeWith: number, planned: number, left: number }) {
  const stats = [
    { label: 'Woke up with', value: wokeWith, tone: 'text-foreground' },
    { label: 'Planned', value: planned, tone: balanceTone(planned) },
    { label: 'Spoons left', value: left, tone: balanceTone(left) },
  ]

  return (
    <Card className='sticky top-0 z-10 grid grid-cols-3 gap-1 px-2 py-1.5 text-center shadow-md'>
      {stats.map((stat) => (
        <div key={stat.label} className='flex flex-col gap-0.5'>
          <span className='text-xs text-muted-foreground'>{stat.label}</span>
          <span className={cn('font-display text-xl font-bold tabular-nums', stat.tone)} aria-live='polite'>{stat.value}</span>
        </div>
      ))}
    </Card>
  )
}

/**
 * The spoons a list of activities leaves.
 *
 * @param start - The spoons of the morning.
 * @param activities - The activities.
 * @param key - `estimated` for the plan, `used` for what happened.
 * @returns The balance.
 */
function balance (start: number, activities: readonly CountedActivity[], key: 'estimated' | 'used'): number {
  return activities.reduce((total, activity) => total + (activity.type === 'gives' ? 1 : -1) * (activity[key] ?? 0), start)
}

/**
 * The export dialog: an image, a table or text of the day.
 *
 * @returns The header button and its dialog.
 */
function ExportDialog () {
  const formats = [
    { label: 'Image', icon: <ImageIcon /> },
    { label: 'Table (CSV)', icon: <TableIcon /> },
    { label: 'Text', icon: <FileTextIcon /> },
  ]

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant='ghost' size='icon' aria-label='Export the day'><ShareIcon /></Button>
      </DialogTrigger>
      <DialogContent className='max-w-[340px]'>
        <DialogHeader>
          <DialogTitle>Export Saturday</DialogTitle>
          <DialogDescription>Share the day with your doctor or keep a copy.</DialogDescription>
        </DialogHeader>
        <div className='flex flex-col gap-2'>
          {formats.map((format) => (
            <Button key={format.label} variant='secondary' className='w-full justify-start' onClick={() => toast.success(`${format.label} ready to share`)}>{format.icon}{format.label}</Button>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  )
}

/**
 * One activity added for the day: a button that switches between taking and giving spoons, its name, a delete
 * button, and its estimated and used (or gained) spoons.
 *
 * @param props - The activity, `onChange` with the changed activity, and `onRemove`.
 * @returns The row.
 */
function OtherActivityRow ({ activity, onChange, onRemove }: { activity: CountedActivity, onChange: (next: CountedActivity) => void, onRemove: () => void }) {
  const gives = activity.type === 'gives'
  const name = activity.label || 'New activity'

  return (
    <div className='flex flex-col gap-1.5 pb-3'>
      <div className='flex items-center gap-1.5'>
        <Button variant='ghost' size='icon-sm' aria-label={gives ? `${name} gives spoons. Switch to takes` : `${name} takes spoons. Switch to gives`} onClick={() => { onChange({ ...activity, type: gives ? 'takes' : 'gives' }) }}>
          <ActivityGlyph type={activity.type} />
        </Button>
        <Input aria-label='Activity name' placeholder='Activity name' value={activity.label} onChange={(event) => { onChange({ ...activity, label: event.target.value }) }} />
        <Button variant='ghost' size='icon-sm' aria-label={`Delete ${name}`} onClick={onRemove}><TrashIcon /></Button>
      </div>
      <div className='grid grid-cols-2 gap-3'>
        <Field label='Estimated'><NumberInput value={activity.estimated} min={0} onValueChange={(value) => { onChange({ ...activity, estimated: value }) }} /></Field>
        <Field label={gives ? 'Gained' : 'Used'}><NumberInput value={activity.used} min={0} onValueChange={(value) => { onChange({ ...activity, used: value }) }} /></Field>
      </div>
    </div>
  )
}

/** The day: the balance updates as the spoons of each activity change. */
export const DailyLog: Story = {
  render: function DailyLogStory () {
    const [wokeWith, setWokeWith] = useState<number | null>(12)
    const [pain, setPain] = useState(4)
    const [activities, setActivities] = useState<CountedActivity[]>(DAY_ACTIVITIES)
    const [others, setOthers] = useState<CountedActivity[]>([{ id: 'o-1', label: 'Doctor appointment', type: 'takes', estimated: 3, used: 4 }])
    const nextIdRef = useRef(2)
    const start = wokeWith ?? 0
    const all = [...activities, ...others]

    /**
     * Changes one number of one activity.
     *
     * @param id - The activity.
     * @param key - `estimated` or `used`.
     * @param value - The new number.
     */
    function update (id: string, key: 'estimated' | 'used', value: number | null): void {
      setActivities((current) => current.map((activity) => (activity.id === id ? { ...activity, [key]: value } : activity)))
    }

    return (
      <Phone>
        <AppHeader>
          <Button variant='ghost' size='icon' aria-label='History'><CalendarIcon /></Button>
          <ExportDialog />
          <Button variant='ghost' size='icon' aria-label='Settings'><SettingsIcon /></Button>
        </AppHeader>
        <main className='d-app flex flex-1 flex-col gap-2.5 overflow-y-auto px-4 pb-3 *:shrink-0'>
          <nav aria-label='Day' className='flex items-center justify-between pt-1'>
            <Button variant='ghost' size='icon-sm' aria-label='Previous day'><ChevronLeftIcon /></Button>
            <span className='text-sm font-semibold'>Today</span>
            <Button variant='ghost' size='icon-sm' aria-label='Next day' disabled><ChevronRightIcon /></Button>
          </nav>
          <BalanceCard wokeWith={start} planned={balance(start, all, 'estimated')} left={balance(start, all, 'used')} />
          <div className='grid grid-cols-[1fr_auto] items-center gap-x-2 gap-y-2 text-sm'>
            <Label htmlFor='woke-at'>Woke up at</Label>
            <Input id='woke-at' defaultValue='07:30' inputMode='numeric' className='w-[112px] text-center' />
            <Label htmlFor='woke-with'>Woke up with</Label>
            <NumberInput id='woke-with' value={wokeWith} min={0} onValueChange={setWokeWith} className='w-[112px]' />
          </div>
          <div className='flex items-center gap-2'>
            <ActivityGlyph type='numeric' />
            <Label id='pain-label' className='w-14'>Pain</Label>
            <Slider aria-labelledby='pain-label' value={[pain]} min={0} max={10} step={1} onValueChange={([next = 0]) => { setPain(next) }} />
            <span className='w-5 text-end text-sm font-semibold tabular-nums'>{pain}</span>
          </div>
          <Separator />
          <div className='grid grid-cols-[minmax(0,1fr)_112px_112px] items-center gap-x-1.5 gap-y-1.5'>
            <span className='text-xs text-muted-foreground'>Activity</span>
            <span className='text-center text-xs text-muted-foreground'>Estimated</span>
            <span className='text-center text-xs text-muted-foreground'>Used</span>
            {activities.map((activity) => (
              <div key={activity.id} className='contents'>
                <span className='flex min-w-0 items-center gap-1.5 text-sm'><ActivityGlyph type={activity.type} /><span className='truncate'>{activity.label}</span></span>
                <NumberInput aria-label={`${activity.label}, estimated`} value={activity.estimated} min={0} onValueChange={(value) => { update(activity.id, 'estimated', value) }} />
                <NumberInput aria-label={`${activity.label}, used`} value={activity.used} min={0} onValueChange={(value) => { update(activity.id, 'used', value) }} />
              </div>
            ))}
          </div>
          <Separator />
          <h2 className='m-0 text-sm font-semibold'>Other activities</h2>
          <div className='flex flex-col'>
            <PresenceGroup>
              {others.map((activity) => (
                <OtherActivityRow
                  key={activity.id}
                  activity={activity}
                  onChange={(next) => { setOthers((current) => current.map((item) => (item.id === next.id ? next : item))) }}
                  onRemove={() => { setOthers((current) => current.filter((item) => item.id !== activity.id)) }}
                />
              ))}
            </PresenceGroup>
          </div>
          <Button
            variant='secondary'
            className='w-full bg-brand-soft text-brand-text'
            onClick={() => {
              const id = `o-${String(nextIdRef.current++)}`
              setOthers((current) => [...current, { id, label: '', type: 'takes', estimated: null, used: null }])
            }}
          >
            <PlusIcon />Add activity…
          </Button>
          <Separator />
          <Field label='How did I wake up?'><Textarea defaultValue='Woke twice, ok overall' rows={1} className='min-h-0' /></Field>
          <Field label='What do I need?'><Textarea placeholder='Rest after the appointment' rows={1} className='min-h-0' /></Field>
        </main>
        <Toaster position='bottom-center' />
      </Phone>
    )
  },
}

/** The history: a calendar with no day after today, and the logged days under it. */
export const History: Story = {
  render: function HistoryStory () {
    const [day, setDay] = useState<Date | undefined>(TODAY)

    return (
      <Phone>
        <AppHeader />
        <main className='flex flex-1 flex-col gap-4 overflow-y-auto px-4 py-4 *:shrink-0'>
          <h1 className='m-0 font-display text-xl font-bold'>History</h1>
          <Card className='flex justify-center p-0'>
            <Calendar mode='single' selected={day} onSelect={setDay} defaultMonth={TODAY} disabled={{ after: TODAY }} />
          </Card>
          <ul className='m-0 flex list-none flex-col gap-2 p-0'>
            {LOGGED_DAYS.map((logged) => (
              <li key={logged.date.toISOString()}>
                <Card className='flex flex-row items-center justify-between p-3'>
                  <span className='text-sm font-medium'>{DAY_FORMAT.format(logged.date)}</span>
                  <span className='flex items-center gap-2 text-xs text-muted-foreground'>
                    {logged.wokeWith} →
                    <Badge variant={logged.left < 0 ? 'danger' : (logged.left <= 2 ? 'warning' : 'success')}>{logged.left} left</Badge>
                  </span>
                </Card>
              </li>
            ))}
          </ul>
        </main>
      </Phone>
    )
  },
}

/** The settings: the account, the theme, the language and the account actions. */
export const Settings: Story = {
  render: function SettingsStory () {
    const email = 'ana@example.com'
    const [typed, setTyped] = useState('')
    const rows = [
      { label: 'Edit activities', icon: <SparklesIcon /> },
      { label: 'Export data (JSON)', icon: <DownloadIcon /> },
      { label: 'Share app', icon: <ShareIcon /> },
      { label: 'Privacy', icon: <ShieldCheckIcon /> },
      { label: 'About', icon: <InfoIcon /> },
    ]

    return (
      <Phone>
        <AppHeader />
        <main className='flex flex-1 flex-col gap-5 overflow-y-auto px-4 py-4 *:shrink-0'>
          <div className='flex items-center gap-3'>
            <Avatar className='size-12'><AvatarFallback>AS</AvatarFallback></Avatar>
            <div className='flex flex-col'><span className='font-semibold'>Ana Souza</span><span className='text-sm text-muted-foreground'>{email}</span></div>
          </div>
          <nav aria-label='Settings' className='flex flex-col'>
            {rows.map((row, index) => (
              <div key={row.label}>
                {index > 0 && <Separator />}
                <button type='button' className='flex h-12 w-full cursor-pointer items-center gap-3 bg-transparent px-1 text-start text-sm [&_svg]:size-5'>
                  {row.icon}<span className='flex-1'>{row.label}</span><ChevronRightIcon tone='current' />
                </button>
              </div>
            ))}
          </nav>
          <p className='m-0 text-sm text-muted-foreground'>Reports (coming soon)</p>
          <div className='flex flex-col gap-2'>
            <Label id='theme-label'>Theme</Label>
            <ToggleGroup type='single' defaultValue='system' aria-labelledby='theme-label' className='w-full'>
              <ToggleGroupItem value='light' className='flex-1'>Light</ToggleGroupItem>
              <ToggleGroupItem value='dark' className='flex-1'>Dark</ToggleGroupItem>
              <ToggleGroupItem value='system' className='flex-1'>System</ToggleGroupItem>
            </ToggleGroup>
          </div>
          <Field label='Language'>
            <Select defaultValue='en'>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value='en'>English</SelectItem>
                <SelectItem value='pt'>Português</SelectItem>
              </SelectContent>
            </Select>
          </Field>
          <div className='mt-auto flex flex-col gap-2'>
            <Button variant='ghost'><LogOutIcon />Sign out</Button>
            <AlertDialog onOpenChange={() => { setTyped('') }}>
              <AlertDialogTrigger asChild><Button variant='destructive'><TrashIcon />Delete account</Button></AlertDialogTrigger>
              <AlertDialogContent className='max-w-[340px]'>
                <AlertDialogTitle>Delete your account?</AlertDialogTitle>
                <AlertDialogDescription>This deletes every day you logged, here and in your Google Drive. Type your email to confirm.</AlertDialogDescription>
                <Input aria-label='Your email' placeholder={email} value={typed} onChange={(event) => { setTyped(event.target.value) }} />
                <div className='flex justify-end gap-2'>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction variant='destructive' disabled={typed !== email}>Delete</AlertDialogAction>
                </div>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        </main>
      </Phone>
    )
  },
}

/** The activities editor: each section reorders by its drag handles, and an item leaves with its trash button. */
export const ActivitiesEditor: Story = {
  render: function ActivitiesEditorStory () {
    const [sections, setSections] = useState(SECTIONS)

    /**
     * Replaces the items of one section.
     *
     * @param title - The section.
     * @param items - Its new items.
     */
    function setItems (title: string, items: ActivitySetting[]): void {
      setSections((current) => current.map((section) => (section.title === title ? { ...section, items } : section)))
    }

    return (
      <Phone>
        <AppHeader />
        <main className='flex flex-1 flex-col gap-4 overflow-y-auto px-4 py-4 *:shrink-0'>
          <div className='flex items-center justify-between'>
            <h1 className='m-0 font-display text-xl font-bold'>Activities</h1>
            <Button size='sm'>Done</Button>
          </div>
          <p className='m-0 text-sm text-muted-foreground'>Drag to reorder. The numbers are the default estimated and used spoons.</p>
          <Card className='flex flex-row items-center gap-3 bg-brand-soft p-3'>
            <ActivityGlyph type='gives' />
            <span className='flex-1 text-sm font-medium'>Waking up spoons</span>
            <Badge variant='brand'>Always first</Badge>
          </Card>
          {sections.map((section) => (
            <section key={section.title} className='flex flex-col gap-2'>
              <div className='flex items-center gap-2'>
                <h2 className='m-0 text-sm font-semibold text-muted-foreground'>{section.title}</h2>
                <Separator className='flex-1' />
              </div>
              <SortableList
                label={section.title}
                items={section.items}
                getId={(item) => item.id}
                onReorder={(items) => { setItems(section.title, items) }}
                renderItem={(item) => (
                  <Card className='flex flex-row items-center gap-2 py-1.5 ps-2 pe-1'>
                    <ActivityGlyph type={item.type} />
                    <span className='min-w-0 flex-1 truncate text-sm'>{item.label}</span>
                    <span className='text-xs text-muted-foreground tabular-nums'>{item.detail}</span>
                    <Button variant='ghost' size='icon-sm' aria-label={`Delete ${item.label}`} onClick={() => { setItems(section.title, section.items.filter((other) => other.id !== item.id)) }}><TrashIcon tone='current' /></Button>
                    <SortableHandle label={`Move ${item.label}`} />
                  </Card>
                )}
              />
              <Button variant='ghost' size='sm' className='self-start' onClick={() => { toast('New item added') }}><PlusIcon />Add item</Button>
            </section>
          ))}
          <Button variant='outline' onClick={() => { setSections(SECTIONS); toast.success('Defaults restored') }}>Restore defaults</Button>
        </main>
        <Toaster position='bottom-center' />
      </Phone>
    )
  },
}

import type { Meta, StoryObj } from '@storybook/react-vite'
import { RICH_TEXT_PRESETS, RichTextEditor } from '@verogic/editor'
import {
  AppleIcon,
  ArrowDownIcon,
  ArrowLeftIcon,
  ArrowUpIcon,
  CloudIcon,
  CopyIcon,
  FileTextIcon,
  FilePlusIcon,
  FolderIcon,
  FolderPlusIcon,
  HardDriveIcon,
  LockIcon,
  LogOutIcon,
  MoreVerticalIcon,
  MoveIcon,
  NotebookIcon,
  PencilLineIcon,
  PlusIcon,
  SearchIcon,
  SettingsIcon,
  TrashIcon,
} from '@verogic/icons'
import {
  Alert,
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
  AlertDialogTrigger,
  Badge,
  Button,
  Card,
  Checkbox,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  EmptyState,
  Field,
  Input,
  Label,
  PasswordInput,
  type PasswordScore,
  PasswordStrength,
  type SaveState,
  SaveStatus,
  Separator,
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarItem,
  type TreeNode,
  TreeView,
} from '@verogic/react'
import { type ReactNode, useEffect, useState } from 'react'

const meta = {
  title:      'Apps/Heagic',
  parameters: { density: 'app', layout: 'centered' },
  globals:    { product: 'verogic' },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

type Mode = 'journal' | 'notes' | 'writing'

const FOLDERS: Record<Exclude<Mode, 'journal'>, string[]> = {
  notes:   ['Recipes', 'Class Notes', 'Research'],
  writing: ['Novel Draft', 'Essays'],
}

const ENTRIES = [
  { id: 'j-06', title: 'Journal — 2026-12-06', updated: 'Just now' },
  { id: 'j-05', title: '', updated: '5 min ago' },
  { id: 'j-04', title: 'Journal — 2026-12-04', updated: '2 d ago' },
  { id: 'j-20', title: 'Journal — 2026-11-20', updated: '2026-11-20' },
]

const PAGES: TreeNode[] = [
  {
    id:       'carbonara',
    label:    'Pasta Carbonara',
    icon:     <FileTextIcon />,
    children: [
      { id: 'sauce', label: 'Sauce ratios', icon: <FileTextIcon /> },
      { id: 'untitled', label: <span className='italic text-muted-foreground'>Untitled</span>, icon: <FileTextIcon /> },
    ],
  },
  { id: 'focaccia', label: 'Focaccia', icon: <FileTextIcon />, children: [] },
  { id: 'ramen', label: 'Weeknight ramen', icon: <FileTextIcon /> },
]

const ENTRY_MARKDOWN = `# 2026-12-06

## Today

- Finished chapter 3
- Read about **cell structure** for Biology 101

## Grateful for

- Sunny walk

## Tomorrow

- [ ] Call Sam
- [ ] Book the dentist
`

/**
 * A wide app window of 1200 × 760, with a border, for the desktop screens.
 *
 * @param props - The window content.
 * @returns The window.
 */
function Window ({ children }: { children: ReactNode }) {
  return <div className='flex h-[760px] w-[1200px] overflow-hidden rounded-xl border bg-canvas text-foreground shadow-lg'>{children}</div>
}

/**
 * The side panel: the three modes, the folders of the current mode, then settings and sign out.
 *
 * @param props - The current mode and folder.
 * @returns The panel.
 */
function SidePanel ({ mode, folder }: { mode: Mode, folder?: string }) {
  const folders = mode === 'journal' ? [] : FOLDERS[mode]

  return (
    <Sidebar label='heagic' className='border-e bg-background'>
      <div className='px-2 pt-1 pb-2 text-lg font-semibold tracking-tight text-brand-text'>heagic</div>
      <SidebarContent>
        <SidebarItem title='Journal' icon={<NotebookIcon />} active={mode === 'journal'} />
        <SidebarItem title='Notes' icon={<FolderIcon />} active={mode === 'notes' && folder === undefined} />
        <SidebarItem title='Writing' icon={<PencilLineIcon />} active={mode === 'writing' && folder === undefined} />
        {folders.length > 0 && (
          <SidebarGroup title={mode === 'notes' ? 'Notes' : 'Writing'} count={folders.length}>
            {folders.map((name) => <SidebarItem key={name} title={name} icon={<FolderIcon />} active={name === folder} />)}
          </SidebarGroup>
        )}
      </SidebarContent>
      <SidebarFooter>
        <SidebarItem title='Settings' icon={<SettingsIcon />} />
        <SidebarItem title='Sign out' icon={<LogOutIcon />} />
      </SidebarFooter>
    </Sidebar>
  )
}

/**
 * The slim sync strip under the top bar: syncing, synced with a Sync button, or an error with Retry.
 *
 * @param props - The sync state.
 * @returns The strip.
 */
function SyncStrip ({ state }: { state: SaveState }) {
  return (
    <div className='flex h-9 items-center justify-between border-b bg-background px-6'>
      <SaveStatus state={state} labels={{ saving: 'Syncing…', saved: 'Synced', error: 'Sync error' }} detail={state === 'saved' ? '2 min ago' : undefined} />
      {state !== 'saving' && <Button variant='ghost' size='sm'>{state === 'error' ? 'Retry' : 'Sync'}</Button>}
    </div>
  )
}

/**
 * The top bar of a page: its title and, on the right, its tools.
 *
 * @param props - The title and the tools.
 * @returns The bar.
 */
function TopBar ({ title, children }: { title: ReactNode, children?: ReactNode }) {
  return (
    <header className='flex h-14 shrink-0 items-center gap-4 border-b bg-background px-6'>
      <h1 className='m-0 flex-1 truncate text-lg font-semibold'>{title}</h1>
      {children}
    </header>
  )
}

/**
 * The pill button at the bottom right of a list, such as "New entry".
 *
 * @param props - The icon and the words.
 * @returns The button.
 */
function FloatingAction ({ icon, children }: { icon: ReactNode, children: ReactNode }) {
  return <Button className='absolute end-6 bottom-6 rounded-full shadow-lg' size='lg'>{icon}{children}</Button>
}

/**
 * The delete button of a row, with its confirmation.
 *
 * @param props - The name of the item and what happens on delete.
 * @returns The button and its dialog.
 */
function DeleteButton ({ name, onDelete }: { name: string, onDelete: () => void }) {
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button variant='ghost' size='icon-sm' aria-label={`Delete ${name}`} className='text-muted-foreground'><TrashIcon /></Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogTitle>Delete this entry?</AlertDialogTitle>
        <AlertDialogDescription>“{name}” goes for good, on every device.</AlertDialogDescription>
        <div className='flex justify-end gap-2'>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction variant='destructive' onClick={onDelete}>Delete</AlertDialogAction>
        </div>
      </AlertDialogContent>
    </AlertDialog>
  )
}

/** The journal: inline search, the sync strip, entries newest first, and the "New entry" button. */
export const Journal: Story = {
  render: function JournalStory () {
    const [query, setQuery] = useState('')
    const [entries, setEntries] = useState(ENTRIES)
    const shown = entries.filter((entry) => (entry.title || 'Untitled').toLowerCase().includes(query.toLowerCase()))

    return (
      <Window>
        <SidePanel mode='journal' />
        <main className='relative flex min-w-0 flex-1 flex-col'>
          <TopBar title='Journal'>
            <div className='w-[360px]'>
              <Input aria-label='Search entries' placeholder='Search entries' startIcon={<SearchIcon />} value={query} onChange={(event) => { setQuery(event.target.value) }} />
            </div>
          </TopBar>
          <SyncStrip state='saved' />
          <div className='flex-1 overflow-y-auto p-6'>
            <ul className='m-0 mx-auto flex max-w-[900px] list-none flex-col gap-1 p-0'>
              {shown.map((entry) => (
                <li key={entry.id} className='flex items-center gap-3 rounded-md px-3 py-2 hover:bg-accent'>
                  <FileTextIcon className='size-5 shrink-0' />
                  <span className={entry.title ? 'flex-1 truncate' : 'flex-1 italic text-muted-foreground'}>{entry.title || 'Untitled'}</span>
                  <span className='text-xs text-muted-foreground'>{entry.updated}</span>
                  <DeleteButton name={entry.title || 'Untitled'} onDelete={() => { setEntries((list) => list.filter((item) => item.id !== entry.id)) }} />
                </li>
              ))}
            </ul>
            {shown.length === 0 && <EmptyState icon={<SearchIcon />} title='No entries match' description={`Nothing in your journal says “${query}”.`} />}
          </div>
          <FloatingAction icon={<PlusIcon />}>New entry</FloatingAction>
        </main>
      </Window>
    )
  },
}

/**
 * The folder grid of Notes, or its empty state.
 *
 * @param props - The folders to show.
 * @returns The screen.
 */
function FolderGrid ({ folders }: { folders: string[] }) {
  return (
    <Window>
      <SidePanel mode='notes' />
      <main className='relative flex min-w-0 flex-1 flex-col'>
        <TopBar title='Notes' />
        <SyncStrip state='saving' />
        <div className='flex-1 overflow-y-auto p-6'>
          {folders.length === 0
            ? <EmptyState icon={<FolderPlusIcon />} title='No folders yet' description='A folder holds pages, and pages can hold sub-pages.' action={<Button><FolderPlusIcon />New folder</Button>} />
            : (
                <div className='grid grid-cols-[repeat(auto-fill,minmax(200px,220px))] gap-4'>
                  {folders.map((name) => (
                    <Card key={name} className='flex h-24 flex-row items-center gap-3 p-4'>
                      <FolderIcon className='size-7 shrink-0' />
                      <span className='flex-1 truncate font-medium'>{name}</span>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant='ghost' size='icon-sm' aria-label={`${name} actions`}><MoreVerticalIcon /></Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align='end'>
                          <DropdownMenuItem><PencilLineIcon />Rename</DropdownMenuItem>
                          <DropdownMenuItem className='text-destructive'><TrashIcon />Delete</DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </Card>
                  ))}
                </div>
              )}
        </div>
        {folders.length > 0 && <FloatingAction icon={<FolderPlusIcon />}>New folder</FloatingAction>}
      </main>
    </Window>
  )
}

/** The Notes folders as a grid of cards, each with a rename and delete menu. */
export const NotesFolders: Story = { render: () => <FolderGrid folders={FOLDERS.notes} /> }

/** Notes before the first folder. */
export const NotesEmpty: Story = { render: () => <FolderGrid folders={[]} /> }

/**
 * The menu of one page in the tree.
 *
 * @param props - The page.
 * @returns The menu.
 */
function PageActions ({ node }: { node: TreeNode }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant='ghost' size='icon-sm' aria-label='Page actions'><MoreVerticalIcon /></Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align='end'>
        <DropdownMenuItem><FilePlusIcon />New sub-page</DropdownMenuItem>
        <DropdownMenuItem><ArrowUpIcon />Move up</DropdownMenuItem>
        <DropdownMenuItem><ArrowDownIcon />Move down</DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem><CopyIcon />Duplicate to…</DropdownMenuItem>
        <DropdownMenuItem><MoveIcon />Move to…</DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem className='text-destructive'><TrashIcon />Delete{node.children?.length ? ` with ${String(node.children.length)} sub-pages` : ''}</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

/** The pages of a folder as an expandable tree, with a menu on each page. */
export const FolderPages: Story = {
  render: function FolderPagesStory () {
    const [expanded, setExpanded] = useState<string[]>(['carbonara'])
    const [selected, setSelected] = useState('sauce')

    return (
      <Window>
        <SidePanel mode='notes' folder='Recipes' />
        <main className='relative flex min-w-0 flex-1 flex-col'>
          <TopBar title='Recipes' />
          <SyncStrip state='error' />
          <div className='flex-1 overflow-y-auto p-6'>
            <TreeView
              aria-label='Pages of Recipes'
              className='mx-auto max-w-[900px]'
              items={PAGES}
              expanded={expanded}
              onExpandedChange={setExpanded}
              selectedId={selected}
              onSelect={(node) => { setSelected(node.id) }}
              renderActions={(node) => <PageActions node={node} />}
            />
          </div>
          <FloatingAction icon={<FilePlusIcon />}>New page</FloatingAction>
        </main>
      </Window>
    )
  },
}

/**
 * The words of a Markdown text: runs that hold a letter or a digit, so list marks and `#` do not count.
 *
 * @param markdown - The text.
 * @returns The number of words.
 */
function countWords (markdown: string): number {
  return markdown.split(/\s+/).filter((word) => /[\p{L}\p{N}]/u.test(word)).length
}

/** The editor: an inline title, the rich-text editor with the full toolbar, the save state and the word count. */
export const Editor: Story = {
  render: function EditorStory () {
    const [title, setTitle] = useState('Journal — 2026-12-06')
    const [body, setBody] = useState(ENTRY_MARKDOWN)
    const [save, setSave] = useState<SaveState>('saved')
    const words = countWords(body)

    useEffect(() => {
      if (save !== 'saving') return
      const timer = setTimeout(() => { setSave('saved') }, 800)

      return () => { clearTimeout(timer) }
    }, [save, body])

    return (
      <Window>
        <main className='flex min-w-0 flex-1 flex-col bg-background'>
          <header className='flex h-14 shrink-0 items-center gap-3 border-b px-4'>
            <Button variant='ghost' size='icon-sm' aria-label='Back'><ArrowLeftIcon /></Button>
            <input aria-label='Title' className='min-w-0 flex-1 bg-transparent text-lg font-semibold outline-none' value={title} onChange={(event) => { setTitle(event.target.value); setSave('saving') }} />
            <SaveStatus state={save} />
          </header>
          <div className='flex min-h-0 flex-1 justify-center overflow-hidden p-6'>
            <RichTextEditor
              aria-label='Entry'
              className='w-full max-w-[900px]'
              contentClassName='min-h-0'
              tools={RICH_TEXT_PRESETS.full}
              value={body}
              onChange={(value) => { setBody(value); setSave('saving') }}
              placeholder='Write about your day…'
            />
          </div>
          <footer className='flex h-9 shrink-0 items-center justify-center border-t text-xs text-muted-foreground'>
            {words} words · {Math.max(1, Math.ceil(words / 200))} min read
          </footer>
        </main>
      </Window>
    )
  },
}

const PROVIDERS = [
  { name: 'Google Drive', description: 'Encrypted files in a hidden app folder.', icon: <CloudIcon />, connected: true },
  { name: 'Local folder', description: 'A folder on this computer.', icon: <HardDriveIcon /> },
  { name: 'OneDrive', description: 'Your Microsoft storage.', icon: <CloudIcon /> },
  { name: 'Dropbox', description: 'Your Dropbox storage.', icon: <CloudIcon />, pro: true },
]

/** The storage settings: one row per provider, the "Sync now" card and the privacy note. */
export const StorageSettings: Story = {
  render: function StorageStory () {
    const [sync, setSync] = useState<SaveState>('saved')

    useEffect(() => {
      if (sync !== 'saving') return
      const timer = setTimeout(() => { setSync('saved') }, 1200)

      return () => { clearTimeout(timer) }
    }, [sync])

    return (
      <Window>
        <SidePanel mode='journal' />
        <main className='flex min-w-0 flex-1 flex-col'>
          <TopBar title='Storage' />
          <div className='flex-1 overflow-y-auto p-6'>
            <div className='mx-auto flex max-w-[720px] flex-col gap-4'>
              <h2 className='m-0 text-sm font-semibold text-muted-foreground'>Connected providers</h2>
              {PROVIDERS.map((provider) => (
                <Card key={provider.name} className='flex flex-row items-center gap-4 p-4'>
                  <span className='flex size-10 items-center justify-center rounded-md bg-muted [&_svg]:size-5'>{provider.icon}</span>
                  <div className='min-w-0 flex-1'>
                    <div className='flex items-center gap-2 font-medium'>{provider.name}{provider.pro && <Badge variant='brand'>Pro</Badge>}</div>
                    <p className='m-0 text-sm text-muted-foreground'>{provider.description}</p>
                  </div>
                  {provider.connected
                    ? (
                        <div className='flex items-center gap-1'>
                          <Badge variant='success' dot>Connected</Badge>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant='ghost' size='icon-sm' aria-label={`${provider.name} actions`}><MoreVerticalIcon /></Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align='end'><DropdownMenuItem className='text-destructive'>Disconnect</DropdownMenuItem></DropdownMenuContent>
                          </DropdownMenu>
                        </div>
                      )
                    : <Button variant='outline' size='sm'>Connect</Button>}
                </Card>
              ))}
              <Card className='flex flex-row items-center gap-4 p-4'>
                <div className='flex-1'>
                  <div className='font-medium'>Sync now</div>
                  <SaveStatus state={sync} labels={{ saving: 'Syncing…', saved: 'Last synced' }} detail={sync === 'saved' ? '5 min ago' : undefined} />
                </div>
                <Button variant='secondary' disabled={sync === 'saving'} onClick={() => { setSync('saving') }}>Sync</Button>
              </Card>
              <p className='m-0 flex items-center gap-2 text-sm text-muted-foreground'><LockIcon className='size-4' />Your notes are encrypted on this device before they leave it.</p>
            </div>
          </div>
        </main>
      </Window>
    )
  },
}

/**
 * A centred card for the sign-in screens.
 *
 * @param props - The card content.
 * @returns The screen.
 */
function AuthScreen ({ children }: { children: ReactNode }) {
  return (
    <div className='flex h-[760px] w-[560px] items-center justify-center rounded-xl border bg-canvas p-6'>
      <Card className='flex w-full max-w-[420px] flex-col gap-5 p-8'>{children}</Card>
    </div>
  )
}

/** Sign in or create an account, with email and password or a provider. */
export const Login: Story = {
  render: function LoginStory () {
    const [signUp, setSignUp] = useState(false)

    return (
      <AuthScreen>
        <div className='flex flex-col gap-1'>
          <span className='text-2xl font-semibold tracking-tight text-brand-text'>heagic</span>
          <h1 className='m-0 text-lg font-semibold'>{signUp ? 'Create your account' : 'Welcome back'}</h1>
        </div>
        <form className='flex flex-col gap-4' onSubmit={(event) => { event.preventDefault() }}>
          <Field label='Email'><Input type='email' autoComplete='email' placeholder='you@example.com' /></Field>
          <Field label='Password'><PasswordInput autoComplete={signUp ? 'new-password' : 'current-password'} /></Field>
          {!signUp && <Button type='button' variant='link' className='self-end'>Forgot password?</Button>}
          <Button type='submit' className='w-full'>{signUp ? 'Create account' : 'Sign in'}</Button>
        </form>
        <div className='flex items-center gap-3 text-xs text-muted-foreground'><Separator className='flex-1' />or<Separator className='flex-1' /></div>
        <div className='grid grid-cols-2 gap-2'>
          {['Google', 'Microsoft', 'GitHub'].map((provider) => <Button key={provider} variant='outline'>{provider}</Button>)}
          <Button variant='outline'><AppleIcon />Apple</Button>
        </div>
        <p className='m-0 text-center text-sm text-muted-foreground'>
          {signUp ? 'Have an account?' : 'New to heagic?'}{' '}
          <Button variant='link' onClick={() => { setSignUp((value) => !value) }}>{signUp ? 'Sign in' : 'Create one'}</Button>
        </p>
      </AuthScreen>
    )
  },
}

/**
 * A rough strength score: length and the kinds of character. The app would use a real estimator such as zxcvbn.
 *
 * @param password - The password.
 * @returns The score, 0 when empty.
 */
function scorePassword (password: string): PasswordScore {
  if (password === '') return 0
  const kinds = [/[a-z]/, /[A-Z]/, /\d/, /[^A-Z\d]/i].filter((kind) => kind.test(password)).length
  const points = Number(password.length >= 8) + Number(password.length >= 12) + Number(kinds >= 2) + Number(kinds >= 3)

  return Math.max(1, Math.min(4, points)) as PasswordScore
}

const SCORE_WORDS = ['', 'Weak', 'Fair', 'Good', 'Strong'] as const

/** Create the vault: master password with its strength, confirmation and the warning to tick. */
export const MasterPassword: Story = {
  render: function MasterPasswordStory () {
    const [password, setPassword] = useState('')
    const [confirm, setConfirm] = useState('')
    const [understood, setUnderstood] = useState(false)
    const score = scorePassword(password)
    const mismatch = confirm !== '' && confirm !== password

    return (
      <AuthScreen>
        <div className='flex flex-col items-center gap-2 text-center'>
          <span className='flex size-12 items-center justify-center rounded-full bg-brand-soft [&_svg]:size-6'><LockIcon /></span>
          <h1 className='m-0 text-lg font-semibold'>Create your master password</h1>
          <p className='m-0 text-sm text-muted-foreground'>It encrypts every note on this device. heagic never sees it.</p>
        </div>
        <div className='flex flex-col gap-2'>
          <Field label='Master password'><PasswordInput autoComplete='new-password' value={password} onChange={(event) => { setPassword(event.target.value) }} /></Field>
          <PasswordStrength score={score} label={SCORE_WORDS[score]} />
        </div>
        <Field label='Confirm password' error={mismatch ? 'The passwords do not match.' : undefined}>
          <PasswordInput autoComplete='new-password' value={confirm} onChange={(event) => { setConfirm(event.target.value) }} />
        </Field>
        <Alert tone='danger' title='It cannot be recovered'>
          <div className='mt-2 flex items-start gap-2'>
            <Checkbox id='understood' checked={understood} onCheckedChange={(checked) => { setUnderstood(checked === true) }} />
            <Label htmlFor='understood' className='font-normal'>I understand that a lost master password means lost notes.</Label>
          </div>
        </Alert>
        <Button disabled={!understood || mismatch || confirm === '' || score < 2}>Create vault</Button>
      </AuthScreen>
    )
  },
}

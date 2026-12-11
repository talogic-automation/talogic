import type { Meta, StoryObj } from '@storybook/react-vite'
import { toast } from 'sonner'
import { Button } from '@verogic/react'
import { Alert, Banner, Presence, ProgressCircle } from '@verogic/react'
import { useEffect, useState } from 'react'
import { EmptyState } from '@verogic/react'
import { Progress } from '@verogic/react'
import { Skeleton } from '@verogic/react'
import { Spinner } from '@verogic/react'
import { Toaster } from '@verogic/react'
import { SaveStatus } from '@verogic/react'

const meta = {
  title: 'Primitives/Feedback',
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

/** Alerts in every tone. */
export const Alerts: Story = {
  render: () => (
    <div className='flex max-w-md flex-col gap-3'>
      <Alert title='New source detected'>Two pages changed layout since the last run.</Alert>
      <Alert tone='success' title='Recipe published'>The schedule starts tomorrow at 07:00.</Alert>
      <Alert tone='warning' title='No records'>The run finished, but the page had no rows.</Alert>
      <Alert tone='danger' title='Run failed'>Sign-in page returned 403. Check the connection.</Alert>
    </div>
  ),
}

/** A toast from Sonner, drawn with the tokens. */
export const Toasts: Story = {
  render: () => (
    <>
      <Toaster />
      <Button variant='outline' onClick={() => toast.success('Run 2026-11-27-1 completed', { description: '412 records sent to Azure Blob.' })}>Show a toast</Button>
    </>
  ),
}

/** Progress, skeleton and spinner. Skeletons copy the real layout. */
export const Loading: Story = {
  render: () => (
    <div className='flex max-w-sm flex-col gap-4'>
      <Progress value={64} aria-label='Run progress' />
      <div className='flex items-center gap-3'>
        <Skeleton className='size-9 rounded-full' />
        <div className='flex flex-1 flex-col gap-1.5'><Skeleton className='h-2.5 w-3/4' /><Skeleton className='h-2.5 w-1/2' /></div>
      </div>
      <span className='flex items-center gap-2 text-[13px] text-muted-foreground'><Spinner />Loading records</span>
    </div>
  ),
}

/** An empty state with one action. */
export const Empty: Story = {
  render: () => (
    <EmptyState className='max-w-sm' title='No schedules yet' description='Run a recipe on a timer and send records to your storage.' action={<Button size='sm'>New schedule</Button>} />
  ),
}

/** The autosave status in each state, for an app header or an editor footer. */
export const Saving: Story = {
  render: () => (
    <div className='flex flex-col items-start gap-3'>
      <SaveStatus state='saving' />
      <SaveStatus state='saved' detail='2 min ago' />
      <SaveStatus state='offline' detail='Changes stay on this device' />
      <SaveStatus state='error' />
    </div>
  ),
}

/** Round progress: determinate rings with and without the value, the tones, and an indeterminate ring. */
export const ProgressCircles: Story = {
  render: function ProgressCirclesStory () {
    const [value, setValue] = useState(10)
    useEffect(() => {
      const timer = setInterval(() => { setValue((current) => (current >= 100 ? 0 : current + 10)) }, 800)

      return () => { clearInterval(timer) }
    }, [])

    return (
      <div className='flex flex-wrap items-center gap-6'>
        <ProgressCircle aria-label='Upload' value={value} size={56} showValue />
        <ProgressCircle aria-label='Sync' value={72} />
        <ProgressCircle aria-label='Checks' value={100} tone='success' size={32} />
        <ProgressCircle aria-label='Storage' value={91} tone='warning' size={32} />
        <ProgressCircle aria-label='Quota' value={100} tone='danger' size={32} />
        <ProgressCircle aria-label='Loading' size={24} />
      </div>
    )
  },
}

/** Page-wide banners for system notices, one per tone. Put one above the page header. */
export const Banners: Story = {
  render: function BannersStory () {
    const [shown, setShown] = useState(true)

    return (
      <div className='flex flex-col overflow-hidden rounded-lg border'>
        <Banner tone='brand' action={<Button size='sm' variant='outline'>See what is new</Button>}>Version 2.4 is out: shared recipes and faster runs.</Banner>
        <Banner>Planned maintenance on Sunday from 02:00 to 03:00 UTC.</Banner>
        <Banner tone='success'>Your domain is verified.</Banner>
        <Presence present={shown} animation='expand'><Banner tone='warning' onDismiss={() => { setShown(false) }}>Your trial ends in 3 days.</Banner></Presence>
        <Banner tone='danger' action={<Button size='sm' variant='outline'>Update card</Button>}>The last payment failed.</Banner>
      </div>
    )
  },
}

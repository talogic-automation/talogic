import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { Avatar, AvatarFallback, Button, Combobox, type ComboboxOption, Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger, Field, Input, Textarea } from '@verogic/react'

const meta = {
  title:      'Primitives/Combobox',
  parameters: {
    docs: {
      description: {
        component: 'A select with a search box. Eager mode filters `options` in the browser. Lazy mode calls `loadOptions` after a pause in typing, cancels stale requests and shows loading, empty and error rows. `multiple` turns the choices into tags, and `createOption` accepts typed text that is not in the list.',
      },
    },
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

const products: ComboboxOption[] = [
  { value: 'verogic', label: 'verogic', description: 'The family portal' },
  { value: 'pargic', label: 'pargic', description: 'Web automation' },
  { value: 'daygic', label: 'daygic', description: 'Day capture' },
  { value: 'ingic', label: 'ingic', description: 'Document intake' },
  { value: 'loomgic', label: 'loomgic', description: 'Weaving data' },
  { value: 'loregic', label: 'loregic', description: 'Knowledge' },
]

const people: [name: string, mail: string][] = [
  ['Ana Souza', 'ana@pargic.com'], ['Bo Lind', 'bo@pargic.com'], ['Carla Mendes', 'carla@daygic.com'], ['Dev Patel', 'dev@verogic.com'],
  ['Edu Russo', 'edu@verogic.com'], ['Fatima Khan', 'fatima@ingic.com'], ['Gus Weber', 'gus@loomgic.com'], ['Hana Sato', 'hana@loregic.com'],
]

/** A pretend server search with 400 ms of latency. It fails for the query "error". */
function searchContacts (query: string, { signal }: { signal: AbortSignal }): Promise<ComboboxOption[]> {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      if (query === 'error') {
        reject(new Error('offline'))

        return
      }
      const text = query.toLowerCase()
      resolve(people.filter(([name, mail]) => name.toLowerCase().includes(text) || mail.includes(text)).map(([name, mail]) => ({
        value:       mail,
        label:       name,
        description: mail,
        icon:        <Avatar className='size-5'><AvatarFallback className='text-[9px]'>{name.split(' ').map((part) => part[0]).join('')}</AvatarFallback></Avatar>,
      })))
    }, 400)
    signal.addEventListener('abort', () => { clearTimeout(timer) })
  })
}

const asMail = (text: string): ComboboxOption | null => (/^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/.test(text) ? { value: text, label: text } : null)

/** Eager, one choice: the list filters as you type. */
export const Eager: Story = {
  render: () => <Field label='Product'><Combobox options={products} placeholder='Pick a product' /></Field>,
}

/** Eager, several choices as tags. */
export const EagerMultiple: Story = {
  render: () => <Field label='Products' hint='Backspace twice removes the last one.'><Combobox multiple options={products} defaultValue={products.slice(1, 2)} placeholder='Add products' /></Field>,
}

/** Lazy contact search for recipients. An address that is not a contact becomes a tag too. Type "error" to see a failed search. */
export const LazyRecipients: Story = {
  render: () => <Field label='To'><Combobox multiple loadOptions={searchContacts} createOption={asMail} placeholder='Search your contacts or type an address' /></Field>,
}

/** The "Edit the action" dialog with the contact search in place of the Find button. */
export const EditTheAction: Story = {
  render: function EditTheActionStory () {
    const [to, setTo] = useState<ComboboxOption[]>([])

    return (
      <Dialog>
        <DialogTrigger asChild><Button>Edit the action</Button></DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit the action</DialogTitle>
            <DialogDescription>Change the details. The action then waits for your OK again.</DialogDescription>
          </DialogHeader>
          <Field label='To'><Combobox multiple value={to} onValueChange={setTo} loadOptions={searchContacts} createOption={asMail} placeholder='Search your contacts' /></Field>
          <Field label='Subject'><Input defaultValue='Marcação de reunião' /></Field>
          <Field label='Message'><Textarea rows={4} defaultValue='Ana, espero que esteja bem. Gostaria de marcar uma reunião para discutirmos os próximos passos do projeto.' /></Field>
          <DialogFooter>
            <Button variant='ghost'>Cancel</Button>
            <Button>Save</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    )
  },
}

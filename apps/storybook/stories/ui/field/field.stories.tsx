import type { Meta, StoryObj } from '@storybook/react-vite'
import { Search } from 'lucide-react'
import { Field } from '@talogic/react'
import { Input } from '@talogic/react'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@talogic/react'
import { Textarea } from '@talogic/react'
import { NumberInput, PasswordInput, PasswordStrength, type PasswordScore } from '@talogic/react'
import { useState } from 'react'

const meta = {
  title:     'Primitives/Field',
  component: Field,
  args:      { label: 'Start URL', hint: 'pargic opens this page first.', error: '', children: null },
  render:    (args) => <div className='max-w-sm'><Field {...args}><Input defaultValue='https://supplier.example/invoices' /></Field></div>,
} satisfies Meta<typeof Field>

export default meta
type Story = StoryObj<typeof meta>

/** A field with a hint. Set an error in the controls to see the invalid state. */
export const Playground: Story = {}

/** Input, textarea, select and a search input, with hint and error states. */
export const Controls: Story = {
  render: () => (
    <div className='grid max-w-2xl grid-cols-2 gap-4'>
      <Field label='API key name' error='Use letters, digits and dashes only.'><Input defaultValue='prod key' /></Field>
      <Field label='Search'><Input placeholder='Find' startIcon={<Search />} /></Field>
      <Field label='Format'>
        <Select defaultValue='csv'>
          <SelectTrigger><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value='csv'>CSV</SelectItem>
            <SelectItem value='json'>JSON Lines</SelectItem>
            <SelectItem value='parquet'>Parquet</SelectItem>
          </SelectContent>
        </Select>
      </Field>
      <Field label='Disabled'><Input disabled defaultValue='Read only' /></Field>
      <Field label='Notes' hint='Shown to the team on every run.' className='col-span-2'><Textarea placeholder='What this recipe collects' /></Field>
    </div>
  ),
}

/** Number inputs with step buttons: arrow keys step too, and typed text is clamped on blur. */
export const Numbers: Story = {
  render: () => (
    <div className='grid max-w-md grid-cols-2 gap-4'>
      <Field label='Woke up with' hint='Spoons'><NumberInput defaultValue={12} min={0} max={30} /></Field>
      <Field label='Servings'><NumberInput defaultValue={2} min={1} /></Field>
      <Field label='Ratio' hint='Steps of 0.1'><NumberInput defaultValue={0.5} step={0.1} min={0} max={1} /></Field>
      <Field label='Disabled'><NumberInput defaultValue={3} disabled /></Field>
    </div>
  ),
}

/**
 * A rough score for the story: one point each for length 8+, 12+, mixed case, and a digit or symbol.
 *
 * @param password - The typed password.
 * @returns The score from 0 to 4.
 */
function scorePassword (password: string): PasswordScore {
  if (password === '') return 0
  const points = [password.length >= 8, password.length >= 12, /[a-z]/.test(password) && /[A-Z]/.test(password), /[\d\W]/.test(password)].filter(Boolean).length

  return Math.max(1, points) as PasswordScore
}

const STRENGTH_WORDS = ['', 'Weak', 'Fair', 'Good', 'Strong'] as const

/** A password with a show button, and the strength meter under a new password. */
export const Passwords: Story = {
  render: function PasswordsStory () {
    const [password, setPassword] = useState('')
    const score = scorePassword(password)

    return (
      <div className='flex max-w-sm flex-col gap-4'>
        <Field label='Password'><PasswordInput defaultValue='correct horse' /></Field>
        <Field label='New master password' hint='It cannot be recovered.'>
          <PasswordInput value={password} onChange={(event) => { setPassword(event.target.value) }} />
        </Field>
        <PasswordStrength score={score} label={STRENGTH_WORDS[score]} />
      </div>
    )
  },
}

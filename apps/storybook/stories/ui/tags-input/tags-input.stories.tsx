import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { Field, TagsInput } from '@verogic/react'

const meta = {
  title:      'Primitives/Tags input',
  component:  TagsInput,
  parameters: {
    docs: {
      description: {
        component: 'Enter, a comma or a semicolon adds a tag. A paste with several entries adds them all. Backspace in the empty input highlights the last tag, and a second Backspace removes it.',
      },
    },
  },
} satisfies Meta<typeof TagsInput>

export default meta
type Story = StoryObj<typeof meta>

/** Keywords, owned by the input. */
export const Keywords: Story = {
  args:   { defaultValue: ['quotes', 'renewals'], placeholder: 'Add a keyword' },
  render: (args) => <Field label='Keywords' hint='Press Enter or type a comma after each keyword.'><TagsInput {...args} /></Field>,
}

/** E-mail recipients: text that is not an address stays in the input, marked invalid, with the error under it. */
export const Recipients: Story = {
  render: function RecipientsStory () {
    const [error, setError] = useState<string>()

    return (
      <Field label='To' error={error} hint='Paste a list of addresses to add them all.'>
        <TagsInput
          placeholder='name@example.com'
          validate={(tag) => /^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/.test(tag)}
          onReject={(rejected) => { setError(`Not an e-mail address: ${rejected.join(', ')}`) }}
          onValueChange={() => { setError(undefined) }}
        />
      </Field>
    )
  },
}

/** At most three tags. */
export const Limited: Story = {
  args:   { defaultValue: ['web', 'app'], max: 3, placeholder: 'Up to three' },
  render: (args) => <Field label='Surfaces'><TagsInput {...args} /></Field>,
}

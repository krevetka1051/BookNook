import type { Meta, StoryObj } from '@storybook/react-vite'
import { useArgs } from 'storybook/preview-api'
import { fn } from 'storybook/test'
import { Modal, type ModalProps } from './Modal'
import { useState } from 'react'
import { Button } from '../Button/Button'
import { ReviewForm as ReviewFormDialog } from '../ReviewForm/ReviewForm'
import coverSrc from '../story-assets/seven-dials-mystery.png'
function ConfirmationStory(args: ModalProps) {
  const [{ open }, updateArgs] = useArgs<ModalProps>()
  const close = () => { updateArgs({ open: false }); args.onClose() }
  return <>
    <Button onClick={() => updateArgs({ open: true })}>Open confirmation</Button>
    <Modal {...args} open={open} onClose={close} footer={<>
      <Button variant="outline" onClick={close}>Cancel</Button>
      <Button variant="danger" onClick={close}>Delete review</Button>
    </>} />
  </>
}

const recordReview = fn()

function ReviewStory(args: ModalProps) {
  const [open, setOpen] = useState(args.open)
  const [published, setPublished] = useState(false)
  const close = () => { setOpen(false); args.onClose() }
  return <>
    <Button onClick={() => { setPublished(false); setOpen(true) }}>Write a review</Button>
    {published && <p role="status">Review submitted in this preview.</p>}
    <ReviewFormDialog initial={args.title === 'Edit review' ? { rating: 4, text: 'A lively country-house mystery.' } : undefined} book={{ title: 'The Seven Dials Mystery', coverSrc }} open={open} onClose={close}
      onPublish={(review) => { recordReview(review); setPublished(true) }} />
  </>
}
const meta = {
  title: 'UI/Modal',
  component: Modal,
  parameters: { layout: 'centered' },
  args: { open: false, title: 'Delete review?', onClose: fn(), children: 'This review of The Seven Dials Mystery will be removed.' },
  argTypes: { children: { control: 'text' }, footer: { control: false } },
} satisfies Meta<typeof Modal>

export default meta
type Story = StoryObj<typeof meta>

export const Confirmation: Story = { render: ConfirmationStory }
export const ReviewForm: Story = { args: { title: 'I read...' }, argTypes: { open: { control: false }, title: { control: false }, children: { control: false } }, render: ReviewStory }

export const EditReview: Story = { ...ReviewForm, args: { title: 'Edit review' } }

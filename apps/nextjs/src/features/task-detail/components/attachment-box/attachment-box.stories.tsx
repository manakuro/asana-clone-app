import type React from 'react';
import { Container } from '@/storybook/decorators/container';
import preview from '../../../../../.storybook/preview';
import { Component } from './component';

type Props = React.ComponentProps<typeof Component>;

const meta = preview.meta({
  title: 'Features/molecules/AttachmentBox',
  component: Component,
  parameters: {
    layout: 'fullscreen',
  },
  decorators: [
    (Story) => (
      <Container>
        <Story />
      </Container>
    ),
  ],
});

function props(options?: Partial<Props>): Props {
  return {
    size: 'md',
    name: '/files/pdf-test.pdf',
    fileName: 'PDF',
    icon: 'outlineFilePdf',
    src: '/files/pdf-test.pdf',
    ...options,
  };
}

export const PDF = meta.story({
  args: props(),
});

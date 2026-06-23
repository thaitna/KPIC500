/**
 * This file is part of the NocoBase (R) project.
 * Copyright (c) 2020-2024 NocoBase Co., Ltd.
 * Authors: NocoBase Team.
 *
 * This project is dual-licensed under AGPL-3.0 and NocoBase Commercial License.
 * For more information, please refer to: https://www.nocobase.com/agreement.
 */

import { fireEvent, render } from '@testing-library/react';
import React from 'react';
import { describe, expect, it, vi } from 'vitest';
import { StableInput, StableTextArea } from '../StableTextInput';

describe('StableTextInput', () => {
  it('does not overwrite focused input with external value updates', () => {
    const onChange = vi.fn();
    const { getByRole, rerender } = render(<StableInput value="" onChange={onChange} />);
    const input = getByRole('textbox') as HTMLInputElement;

    fireEvent.focus(input);
    fireEvent.change(input, { target: { value: 'khoi' } });

    rerender(<StableInput value="kho" onChange={onChange} />);

    expect(input.value).toBe('khoi');
  });

  it('syncs external value when not focused', () => {
    const { getByRole, rerender } = render(<StableInput value="old" />);
    const input = getByRole('textbox') as HTMLInputElement;

    rerender(<StableInput value="new" />);

    expect(input.value).toBe('new');
  });

  it('applies the same focused behavior to textarea', () => {
    const { getByRole, rerender } = render(<StableTextArea value="" />);
    const textarea = getByRole('textbox') as HTMLTextAreaElement;

    fireEvent.focus(textarea);
    fireEvent.change(textarea, { target: { value: 'duưự' } });

    rerender(<StableTextArea value="du" />);

    expect(textarea.value).toBe('duưự');
  });
});

/**
 * This file is part of the NocoBase (R) project.
 * Copyright (c) 2020-2024 NocoBase Co., Ltd.
 * Authors: NocoBase Team.
 *
 * This project is dual-licensed under AGPL-3.0 and NocoBase Commercial License.
 * For more information, please refer to: https://www.nocobase.com/agreement.
 */

import { render, waitFor } from '@testing-library/react';
import React from 'react';
import { describe, expect, it, vi } from 'vitest';
import { FieldModelRenderer } from '../FieldModelRenderer';

vi.mock('@nocobase/flow-engine', () => ({
  FlowModelRenderer: () => null,
}));

describe('FieldModelRenderer', () => {
  it('defers committing text changes while IME composition is active', async () => {
    const model = { setProps: vi.fn() };
    const onChange = vi.fn();

    render(<FieldModelRenderer model={model} onChange={onChange} />);

    await waitFor(() => expect(model.setProps).toHaveBeenCalled());
    const injectedProps = model.setProps.mock.calls.at(-1)?.[0];

    injectedProps.onCompositionStart();
    injectedProps.onChange({ target: { value: 'khoi' }, nativeEvent: { isComposing: true } });

    expect(model.setProps).toHaveBeenCalledTimes(1);
    expect(onChange).not.toHaveBeenCalled();

    injectedProps.onCompositionEnd({ currentTarget: { value: 'khởi' } });

    expect(model.setProps).toHaveBeenCalledTimes(1);
    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onChange).toHaveBeenCalledWith('khởi');
  });

  it('keeps normal non-composition changes immediate', async () => {
    const model = { setProps: vi.fn() };
    const onChange = vi.fn();

    render(<FieldModelRenderer model={model} onChange={onChange} />);

    await waitFor(() => expect(model.setProps).toHaveBeenCalled());
    const injectedProps = model.setProps.mock.calls.at(-1)?.[0];

    injectedProps.onChange({ target: { value: 'abc' } });

    expect(model.setProps).toHaveBeenCalledTimes(1);
    expect(onChange).toHaveBeenCalledWith('abc');
  });

  it('updates the model directly when no outer onChange is provided', async () => {
    const model = { setProps: vi.fn() };

    render(<FieldModelRenderer model={model} />);

    await waitFor(() => expect(model.setProps).toHaveBeenCalled());
    const injectedProps = model.setProps.mock.calls.at(-1)?.[0];

    injectedProps.onChange({ target: { value: 'abc' } });

    expect(model.setProps).toHaveBeenLastCalledWith({ value: 'abc' });
  });
});

/**
 * This file is part of the NocoBase (R) project.
 * Copyright (c) 2020-2024 NocoBase Co., Ltd.
 * Authors: NocoBase Team.
 *
 * This project is dual-licensed under AGPL-3.0 and NocoBase Commercial License.
 * For more information, please refer to: https://www.nocobase.com/agreement.
 */

import { Input } from 'antd';
import type { InputProps, TextAreaProps } from 'antd/es/input';
import React, { useEffect, useRef, useState } from 'react';

function normalizeValue(value: any) {
  return value == null ? '' : value;
}

function useStableTextValue<T extends HTMLInputElement | HTMLTextAreaElement>(props: {
  value?: any;
  onChange?: (event: React.ChangeEvent<T>) => void;
  onFocus?: (event: React.FocusEvent<T>) => void;
  onBlur?: (event: React.FocusEvent<T>) => void;
  onCompositionStart?: (event: React.CompositionEvent<T>) => void;
  onCompositionEnd?: (event: React.CompositionEvent<T>, flag?: boolean) => void;
}) {
  const { value, onChange, onFocus, onBlur, onCompositionStart, onCompositionEnd } = props;
  const [inputValue, setInputValue] = useState(normalizeValue(value));
  const focusedRef = useRef(false);
  const composingRef = useRef(false);

  useEffect(() => {
    if (!focusedRef.current && !composingRef.current) {
      setInputValue(normalizeValue(value));
    }
  }, [value]);

  return {
    value: inputValue,
    onChange: (event: React.ChangeEvent<T>) => {
      setInputValue(event.target.value);
      onChange?.(event);
    },
    onFocus: (event: React.FocusEvent<T>) => {
      focusedRef.current = true;
      setInputValue(event.target.value);
      onFocus?.(event);
    },
    onBlur: (event: React.FocusEvent<T>) => {
      focusedRef.current = false;
      composingRef.current = false;
      setInputValue(event.target.value);
      onBlur?.(event);
    },
    onCompositionStart: (event: React.CompositionEvent<T>) => {
      composingRef.current = true;
      onCompositionStart?.(event);
    },
    onCompositionEnd: (event: React.CompositionEvent<T>) => {
      composingRef.current = false;
      setInputValue(event.currentTarget.value);
      onCompositionEnd?.(event);
    },
  };
}

export function StableInput(props: InputProps) {
  const stableProps = useStableTextValue<HTMLInputElement>(props);

  return <Input {...props} {...stableProps} />;
}

export function StableTextArea(props: TextAreaProps) {
  const stableProps = useStableTextValue<HTMLTextAreaElement>(props);

  return <Input.TextArea {...props} {...stableProps} />;
}

/**
 * This file is part of the NocoBase (R) project.
 * Copyright (c) 2020-2024 NocoBase Co., Ltd.
 * Authors: NocoBase Team.
 *
 * This project is dual-licensed under AGPL-3.0 and NocoBase Commercial License.
 * For more information, please refer to: https://www.nocobase.com/agreement.
 */

import { FlowModelRenderer, FlowModelRendererProps } from '@nocobase/flow-engine';
import _ from 'lodash';
import React, { useCallback, useEffect, useMemo, useRef } from 'react';

const flowModelRendererPropKeys: (keyof FlowModelRendererProps)[] = [
  'model',
  'uid',
  'fallback',
  'key',
  'showFlowSettings',
  'flowSettingsVariant',
  'hideRemoveInSettings',
  'showTitle',
  'inputArgs',
  'showErrorFallback',
  'settingsMenuLevel',
  'extraToolbarItems',
];

export function FieldModelRenderer(props: any) {
  const { model, onChange, ...rest } = props;
  const composingRef = useRef(false);

  const getChangeValue = useCallback((e: any) => {
    if (e && e.target && typeof e.target.value !== 'undefined') {
      return e.target.value;
    }
    if (e && e.currentTarget && typeof e.currentTarget.value !== 'undefined') {
      return e.currentTarget.value;
    }
    if (
      typeof e === 'string' ||
      typeof e === 'number' ||
      typeof e === 'boolean' ||
      (typeof e === 'object' && !(e instanceof Event))
    ) {
      return e;
    }
    return null;
  }, []);

  const commitValue = useCallback(
    (val: any) => {
      if (onChange) {
        onChange(val);
        return;
      }
      model.setProps({ value: val });
    },
    [model, onChange],
  );

  const handleChange = useCallback(
    (e: any) => {
      const val = getChangeValue(e);

      if (composingRef.current || e?.nativeEvent?.isComposing) {
        return;
      }
      commitValue(val);
    },
    [commitValue, getChangeValue],
  );
  const handleCompositionStart = useCallback(() => {
    composingRef.current = true;
  }, []);

  const handleCompositionEnd = useCallback(
    (e: React.CompositionEvent<HTMLInputElement> | any, flag = true) => {
      composingRef.current = false;
      if (flag) {
        const val = getChangeValue(e);
        commitValue(val);
      }
    },
    [commitValue, getChangeValue],
  );

  const modelProps = useMemo(
    () => ({
      onCompositionStart: handleCompositionStart,
      onCompositionEnd: handleCompositionEnd,
      ..._.omit(rest, flowModelRendererPropKeys),
      onChange: handleChange,
    }),
    [handleCompositionEnd, handleCompositionStart, handleChange, rest],
  );

  useEffect(() => {
    model && model.setProps(modelProps);
  }, [model, modelProps]);

  return <FlowModelRenderer model={model} {...rest} />;
}

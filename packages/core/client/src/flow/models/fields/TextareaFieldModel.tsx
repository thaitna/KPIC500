/**
 * This file is part of the NocoBase (R) project.
 * Copyright (c) 2020-2024 NocoBase Co., Ltd.
 * Authors: NocoBase Team.
 *
 * This project is dual-licensed under AGPL-3.0 and NocoBase Commercial License.
 * For more information, please refer to: https://www.nocobase.com/agreement.
 */

import React from 'react';
import { largeField, EditableItemModel } from '@nocobase/flow-engine';
import { FieldModel } from '../base';
import { StableTextArea } from './StableTextInput';

@largeField()
export class TextareaFieldModel extends FieldModel {
  render() {
    return <StableTextArea {...this.props} />;
  }
}

EditableItemModel.bindModelToInterface('TextareaFieldModel', ['textarea'], {
  isDefault: true,
  defaultProps: {
    autoSize: {
      maxRows: 10,
      minRows: 3,
    },
  },
});

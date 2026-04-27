import { TextField } from '@mui/material';
import React from 'react';

const CustomTextInput = ({
  field, form: { touched, errors }, label, inputRef, disabled, style, ...props
}) => (
  <div className="input-group">
    <TextField
      fullWidth
      ref={inputRef}
      label={label}
      variant='filled'
      error={(touched && !!errors[field.name])}
      helperText={errors[field.name]}
      inputProps={{ readOnly: disabled, style:{...style} }}
      {...field}
      {...props}
    />
  </div>
);

CustomTextInput.defaultProps = {
  inputRef: undefined,
  label: null
};


export default CustomTextInput;

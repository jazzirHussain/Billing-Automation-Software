import { FormControl, Grid, InputLabel, MenuItem, Select, TextField, useMediaQuery } from '@mui/material'
import React from 'react'

function FieldGenerator({ formFields = [], setFormData, formData = {} }) {

  const isMobile = useMediaQuery('(max-width: 700px)');

  const handleChange = (e) => {
    if (setFormData) {
      setFormData({
        ...formData,
        [e.target.name]: e.target.value,
      });
    }
  };

  return (
    formFields.map((field, i) => (
      <Grid item xs={isMobile ? (field.mobileWidth || field.width) : field.width}>
        {field.type === 'select' ?
          <FormControl variant={field.variant} fullWidth key={i}>
            <InputLabel id={field.label}>{field.label}</InputLabel>
            <Select
              sx={{
                '.MuiSvgIcon-root ': {
                  fill: "white !important",
                }
              }}
              labelId={field.label}
              value={formData[field.id] || ''}
              label={field.label}
              onChange={handleChange}
              name={field.id}
            >
              {field.options?.map((option,i) => <MenuItem key={i} value={option.value}>{option.label}</MenuItem>)}
            </Select>
          </FormControl>
          :
          <TextField
            InputLabelProps={field.type === 'date' ? { shrink:  true}: {}}
            name={field.id}
            key={i}
            fullWidth
            value={formData[field.id] || ''}
            onChange={handleChange}
            // inputProps={{ readOnly: (field.disabled || false) }}
            {...field}
          />
        }
      </Grid>
    ))
  )
}

export default FieldGenerator
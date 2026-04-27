import React, { useMemo } from 'react'
import * as Yup from 'yup';
import { Field, Form, Formik } from 'formik'
import CustomTextInput from '../Formik/CustomTextInput';
import { Button, Grid, Stack, useMediaQuery } from '@mui/material';
import CircleLoader from './CircleLoader';
import { useSelector } from 'react-redux';
import useGstDetail from '../../Hooks/useGstDetail';

const partialSchema = Yup.object().shape({
  gstin: Yup.string()
    .required('GSTin is required.')
    .max(60, 'GSTin must only be less than 60 characters.'),
})

const fullSchema = Yup.object().shape({
  gstin: Yup.string()
    .required('GSTin is required.')
    .max(60, 'GSTin must only be less than 60 characters.'),
  tradeName: Yup.string()
    .required('Trade Name is required.'),
  legalName: Yup.string()
    .required('Leal Name is required.'),
  address1: Yup.string()
    .required('Address is required.'),
  pinCode: Yup.string()
    .required('PIN Code is required.')
    .length(6, 'Invalid PIN format.'),
});
function GstDetailsForm({ customer = {}, onCloseModal, submitAction }) {

  const { isLoading } = useSelector(state => ({
    isLoading: state.global.isLoaderVisible.gestVerify || state.global.isLoaderVisible.addGst
  }))
  const isMobile = useMediaQuery('(max-width: 700px)');

  const {
    gstDetails,
    getGstDetails,
    clearGstDetails,
    isLoading: isGstDetailLoading,
    isGstVerified
  } = useGstDetail()

  const initFormikValues = {
    gstin: customer?.gstin || '',
    tradeName: customer?.tradeName || '',
    legalName: customer?.legalName || '',
    address1: customer?.address1 || '',
    address2: customer?.address2 || '',
    stateCode: customer?.stateCode || '',
    pinCode: customer?.pinCode || '',
  };

  const isObjectEmpty = (obj) => (Object.keys(obj).length === 0)

  const onSubmitForm = (formData, { setValues }) => {
    if (isObjectEmpty(gstDetails)) {
      return getGstDetails(formData.gstin, setValues)
    }
    submitAction(formData)
    clearGstDetails()
    onCloseModal()
  }

  const onClose = () => {
    clearGstDetails()
    onCloseModal()
  }

  const shouldFormDisplay = useMemo(() => isGstVerified || !isObjectEmpty(customer), [gstDetails, customer])
  
  return (
    <div>
      <Formik
        initialValues={initFormikValues}
        validateOnChange
        validationSchema={shouldFormDisplay ? fullSchema : partialSchema}
        onSubmit={onSubmitForm}
      >
        {() => (
          <Form>
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <Field
                  disabled={isGstDetailLoading || !!gstDetails['gstin']}
                  name='gstin'
                  label='GSTin'
                  type='text'
                  placeholder='AAAAAAAAAAAA'
                  style={{ textTransform: 'uppercase' }}
                  component={CustomTextInput}
                />
              </Grid>
              {shouldFormDisplay &&
                <>
                  <Grid item xs={isMobile ? 12 : 6}>
                    <Field
                      disabled={isLoading}
                      name="tradeName"
                      type="text"
                      label="Trade Name"
                      placeholder="Sophise Technologies"
                      style={{ textTransform: 'capitalize' }}
                      component={CustomTextInput}
                    />
                  </Grid>
                  <Grid item xs={isMobile ? 12 : 6}>
                    <Field
                      disabled={isLoading}
                      name="legalName"
                      type="text"
                      label="Legal Name"
                      placeholder="Sophise Technologies"
                      style={{ textTransform: 'capitalize' }}
                      component={CustomTextInput}
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <Field
                      disabled={isLoading}
                      name="address1"
                      type="text"
                      label="Address 1"
                      placeholder="IX/A CALIFORNIA"
                      style={{ textTransform: 'capitalize' }}
                      component={CustomTextInput}
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <Field
                      disabled={isLoading}
                      name="address2"
                      type="text"
                      label="Address 2"
                      placeholder="Street, City"
                      style={{ textTransform: 'capitalize' }}
                      component={CustomTextInput}
                    />
                  </Grid>
                  <Grid item xs={6}>
                    <Field
                      disabled={isLoading}
                      name="stateCode"
                      type="text"
                      label="State Code"
                      placeholder="32"
                      style={{ textTransform: 'capitalize' }}
                      component={CustomTextInput}
                    />
                  </Grid>
                  <Grid item xs={6}>
                    <Field
                      disabled={isLoading}
                      name="pinCode"
                      type="text"
                      label="PIN Code"
                      placeholder=""
                      style={{ textTransform: 'capitalize' }}
                      component={CustomTextInput}
                    />
                  </Grid>
                </>
              }
              <Grid item xs={12}>
                <Stack gap={2} justifyContent={'end'} direction={'row'}>
                  <Button
                    variant='outlined'
                    sx={{ fontWeight: 'bold', letterSpacing: '2px' }}
                    color='secondary'
                    disabled={isLoading}
                    size='small'
                    onClick={onClose}
                  >
                    Close
                  </Button>

                  <Button
                    variant='contained'
                    sx={{ fontWeight: 'bold', letterSpacing: '2px' }}
                    color='secondary'
                    type='submit'
                    disabled={isLoading || isGstDetailLoading}
                    size='small'
                  >
                    <CircleLoader isLoading={isLoading || isGstDetailLoading} />
                    &nbsp;
                    {!shouldFormDisplay ? (isGstDetailLoading ? 'Verifying' : 'Verify') : (isLoading ? 'Saving' : 'Save')}
                  </Button>
                </Stack>
              </Grid>
            </Grid>
          </Form>
        )}
      </Formik>
    </div>
  )
}

export default GstDetailsForm
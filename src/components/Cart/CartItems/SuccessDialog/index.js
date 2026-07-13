import * as React from 'react';
import { useState } from 'react';
import {
  DialogContent,
  Dialog,
  Button,
  DialogActions,
  Typography,
  Card,
  CardContent,
} from '@material-ui/core';
import { api_url } from '../../../../config';
const axios = require('axios').default;

export default function SucessDialog({
  open,
  handleClose,
  estimateId,
  name,
  deliveryDate,
  stateName,
}) {
  const [aadhaarFile, setAadhaarFile] = useState(null);
  const [uploadStatus, setUploadStatus] = useState(''); // '', 'uploading', 'success', 'error'

  const handleUpload = () => {
    if (!aadhaarFile) {
      alert('Please select a file first.');
      return;
    }
    setUploadStatus('uploading');
    const formData = new FormData();
    formData.append('estimateId', estimateId);
    formData.append('document', aadhaarFile);

    axios.post(`${api_url}/estimate/transport-document`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      }
    })
      .then((res) => {
        setUploadStatus('success');
      })
      .catch((err) => {
        setUploadStatus('error');
        const errMsg = err.response?.data?.error || 'Upload failed. Please try again later or send the document through WhatsApp.';
        alert(errMsg);
      });
  };

  return (
    <div>
      <Dialog
        open={open}
        onClose={handleClose}
        aria-labelledby='alert-dialog-title'
        aria-describedby='alert-dialog-description'
      >
        <DialogContent style={{ background: '#46074e', textAlign: 'center' }}>
          <img
            alt='order_done'
            style={{ width: '200px' }}
            src={process.env.PUBLIC_URL + `/Imgs/ORDER_DONE.gif`}
          />
          <Typography
            style={{ color: '#ffff', fontWeight: 'bold', fontSize: '1.4rem', marginBottom: '10px' }}
            variant='h5'
          >
            🎉 Estimate Created Successfully
          </Typography>
          <Typography
            style={{ color: '#ffff', fontSize: '0.95rem', marginBottom: '15px', fontStyle: 'italic' }}
            variant='body1'
          >
            Dear {name}, your estimate has been successfully reserved. Once payment is received, we will begin stock allocation, packing, and dispatch processing.
          </Typography>

          <Typography variant="body2" style={{ color: '#ffff', fontWeight: 'bold', marginTop: '10px' }}>
            Estimate No.
          </Typography>
          <div style={{
            background: '#fed700',
            color: '#46074e',
            padding: '8px 24px',
            borderRadius: '25px',
            display: 'inline-block',
            fontWeight: 'bold',
            fontSize: '1.25rem',
            margin: '8px 0 15px 0',
            letterSpacing: '1px',
            boxShadow: '0px 3px 6px rgba(0,0,0,0.25)'
          }}>
            {estimateId}
          </div>

          <div style={{
            background: 'rgba(255, 255, 255, 0.08)',
            borderRadius: '8px',
            padding: '15px',
            textAlign: 'left',
            color: '#ffff',
            marginBottom: '20px',
            border: '1px solid rgba(255, 255, 255, 0.2)'
          }}>
            <Typography variant="subtitle2" style={{ fontWeight: 'bold', marginBottom: '10px', color: '#fed700' }}>
              📋 Next Steps Timeline
            </Typography>
            <div style={{ marginBottom: '8px', fontSize: '0.85rem' }}>
              <strong>✓ Step 1:</strong> Complete payment using the QR Code below.
            </div>
            <div style={{ marginBottom: '8px', fontSize: '0.85rem' }}>
              <strong>✓ Step 2:</strong> Mention Estimate ID: <strong style={{ color: '#fed700' }}>{estimateId}</strong> in the payment remarks.
            </div>
            <div style={{ marginBottom: '8px', fontSize: '0.85rem' }}>
              <strong>✓ Step 3:</strong> Share the payment screenshot via WhatsApp.
            </div>
            <div style={{ marginBottom: '8px', fontSize: '0.85rem' }}>
              <strong>✓ Step 4:</strong> Our team will verify your payment and contact you before tomorrow 1:00 PM to confirm the collection point.
            </div>
            <div style={{ fontSize: '0.85rem' }}>
              <strong>✓ Step 5:</strong> LLR / Parcel Copy will be shared within 2 days after payment.
            </div>
          </div>

          <Card style={{
            background: '#ffffff',
            borderRadius: '12px',
            marginBottom: '20px',
            boxShadow: '0px 4px 20px rgba(0, 0, 0, 0.35)',
            textAlign: 'center'
          }}>
            <CardContent style={{ padding: '20px' }}>
              <Typography variant="subtitle1" style={{ fontWeight: 'bold', color: '#46074e', marginBottom: '8px' }}>
                💳 Complete Your Payment
              </Typography>
              <Typography variant="body2" style={{ color: '#555555', marginBottom: '12px' }}>
                Please scan the QR code below using GPay, PhonePe, Paytm, or any UPI app.
              </Typography>
              <Typography variant="body2" style={{ fontWeight: 'bold', color: '#fb641b', marginBottom: '15px' }}>
                ⚠️ Important: Mention "{estimateId}" in payment remarks.
              </Typography>
              <img
                alt='Payment QR Code'
                style={{
                  width: '100%',
                  maxWidth: '280px',
                  height: 'auto',
                  display: 'block',
                  margin: '0 auto 15px auto',
                  borderRadius: '8px',
                  boxShadow: '0px 3px 10px rgba(0, 0, 0, 0.25)'
                }}
                src={`${process.env.PUBLIC_URL}/Imgs/SK-Scanner.png`}
              />
              <Typography variant="caption" style={{ color: '#46074e', fontWeight: 'bold', display: 'block' }}>
                ✓ Accepted via UPI • GPay • PhonePe • Paytm • BHIM
              </Typography>
            </CardContent>
          </Card>

          <div style={{
            background: '#d4edda',
            color: '#155724',
            padding: '12px 15px',
            borderRadius: '8px',
            fontWeight: 'bold',
            fontSize: '0.9rem',
            border: '1px solid #c3e6cb',
            marginBottom: '20px',
            textAlign: 'center',
            lineHeight: '1.4'
          }}>
            📱 After completing your payment, please share the payment screenshot on WhatsApp for faster payment verification and order confirmation.
          </div>

          <Button
            onClick={handleClose}
            style={{
              background: '#fed700',
              color: '#46074e',
              width: '100%',
              textTransform: 'none',
              fontWeight: 'bold',
              marginBottom: '20px',
            }}
          >
            Download Estimate
          </Button>

          {stateName && stateName !== 'Tamil Nadu' && (
            <div style={{
              background: '#ffffcc',
              padding: '15px',
              borderRadius: '8px',
              marginTop: '15px',
              textAlign: 'center',
              border: '2px dashed #fed700'
            }}>
              <Typography
                variant='subtitle1'
                style={{ fontWeight: 'bold', color: '#46074e' }}
              >
                🚚 Out-of-State Orders
              </Typography>
              <Typography
                variant='body2'
                style={{ color: '#000', marginBottom: '5px', fontWeight: 'bold' }}
              >
                Upload Aadhaar (Required before Dispatch)
              </Typography>
              <Typography
                variant='caption'
                style={{ color: '#555', display: 'block', marginBottom: '15px' }}
              >
                You can skip this now and upload it later. Our team will contact you if required.
              </Typography>

              {uploadStatus === 'success' ? (
                <>
                  <Typography
                    variant='body1'
                    style={{ color: 'green', fontWeight: 'bold', margin: '15px 0' }}
                  >
                    ✓ Aadhaar uploaded successfully.
                  </Typography>
                  <Button
                    variant='contained'
                    onClick={handleClose}
                    style={{
                      background: '#46074e',
                      color: '#fed700',
                      fontWeight: 'bold',
                      textTransform: 'none',
                      marginTop: '5px',
                    }}
                  >
                    Close
                  </Button>
                </>
              ) : (
                <>
                  <input
                    accept='image/png, image/jpeg, image/jpg, application/pdf'
                    style={{ display: 'none' }}
                    id='aadhaar-dialog-upload'
                    type='file'
                    disabled={uploadStatus === 'uploading'}
                    onChange={(e) => {
                      const file = e.target.files[0];
                      if (file) {
                        if (file.size > 5 * 1024 * 1024) {
                          alert('Please upload JPG, PNG or PDF (Max 5 MB).');
                          return;
                        }
                        setAadhaarFile(file);
                      }
                    }}
                  />
                  <label htmlFor='aadhaar-dialog-upload'>
                    <Button
                      variant='contained'
                      component='span'
                      disabled={uploadStatus === 'uploading'}
                      style={{
                        background: '#46074e',
                        color: '#fed700',
                        fontWeight: 'bold',
                        textTransform: 'none',
                        marginBottom: '10px'
                      }}
                    >
                      Choose Aadhaar Document
                    </Button>
                  </label>

                  {aadhaarFile && (
                    <Typography
                      variant='body2'
                      style={{ color: '#46074e', fontWeight: 'bold', marginBottom: '15px' }}
                    >
                      Selected: {aadhaarFile.name}
                    </Typography>
                  )}

                  <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', marginTop: '10px' }}>
                    <Button
                      variant='contained'
                      onClick={handleUpload}
                      disabled={!aadhaarFile || uploadStatus === 'uploading'}
                      style={{
                        background: '#fb641b',
                        color: '#fff',
                        fontWeight: 'bold',
                        textTransform: 'none',
                      }}
                    >
                      {uploadStatus === 'uploading' ? '⏳ Uploading Aadhaar...' : 'Upload Aadhaar'}
                    </Button>
                    <Button
                      variant='outlined'
                      onClick={handleClose}
                      disabled={uploadStatus === 'uploading'}
                      style={{
                        borderColor: '#46074e',
                        color: '#46074e',
                        fontWeight: 'bold',
                        textTransform: 'none',
                      }}
                    >
                      Skip for Now
                    </Button>
                  </div>
                </>
              )}
            </div>
          )}
        </DialogContent>
        {/* <DialogActions style={{ background: '#46074e' }}>
          <Button
            onClick={handleClose}
            disabled={uploadStatus === 'uploading'}
            style={{
              background: '#fed700',
              color: '#46074e',
              width: '100%',
              textTransform: 'none',
              fontWeight: 'bold',
            }}
          >
            Closedd
          </Button>
        </DialogActions> */}
      </Dialog>
    </div>
  );
}

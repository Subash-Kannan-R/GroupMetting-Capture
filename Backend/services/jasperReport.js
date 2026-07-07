const fs = require('fs/promises');
const path = require('path');
const { renderJRXML } = require('jasperreports');

const REPORT_PATH = path.join(__dirname, '..', 'reports', 'meeting-capture.jrxml');

const loadTemplate = async () => {
  return fs.readFile(REPORT_PATH, 'utf8');
};

const decodePhotoBytes = (photoData) => {
  const base64 = photoData.includes(',') ? photoData.split(',')[1] : photoData;
  return Uint8Array.from(Buffer.from(base64, 'base64'));
};

const generateCaptureReport = async (capture) => {
  const jrxml = await loadTemplate();
  const photoBytes = decodePhotoBytes(capture.photoData);

  const fields = {
    federationName: capture.federationName || '—',
    clusterName: capture.clusterName || '—',
    groupName: capture.groupName || '—',
    userRole: capture.userRole || '—',
    institutionType: capture.institutionType || '—',
    capturedAt: new Date(capture.capturedAt).toLocaleString(),
    captureId: capture._id.toString(),
    photoKey: 'capture-photo',
  };

  return renderJRXML(jrxml, {
    fields,
    imageResolver: async (imagePath) => {
      if (imagePath === 'capture-photo') {
        return photoBytes;
      }
      return null;
    },
  });
};

module.exports = { generateCaptureReport, loadTemplate };

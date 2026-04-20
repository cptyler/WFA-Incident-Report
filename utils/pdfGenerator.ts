import { HistoricalReport } from '../store/incidentStore';
import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';
import { Platform, Alert } from 'react-native';

export const generateHtmlForReport = (state: HistoricalReport | any) => {
  const vitalsHtml = state.vitalsLog.map((v: any) => 
    `<tr>
      <td>${v.time}</td>
      <td>${v.lor || '-'}</td>
      <td>${v.hr || '-'}</td>
      <td>${v.rr || '-'}</td>
      <td>${v.sctm || '-'}</td>
      <td>${v.bp || '-'}</td>
      <td>${v.pupils || '-'}</td>
    </tr>`
  ).join('');

  const incidentDateString = new Date(state.incidentDate).toLocaleDateString();

  const imagesHtml = state.vitalsLog
    .filter((v: any) => !!v.imageUri)
    .map((v: any) => `
      <div style="margin-bottom: 20px; page-break-inside: avoid; text-align: center;">
        <p style="text-align: left;"><strong>Record attached on:</strong> ${incidentDateString} at ${v.time}</p>
        <img src="${v.imageUri}" style="max-width: 100%; max-height: 500px; border: 1px solid #ccc; border-radius: 8px;" />
      </div>
    `).join('');

  const appendixHtml = imagesHtml 
    ? `<div class="section" style="page-break-before: always;">
         <h2>Image Appendix (Evidence)</h2>
         ${imagesHtml}
       </div>`
    : '';

  return `
    <html>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, minimum-scale=1.0, user-scalable=no" />
        <style>
          body { font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; padding: 20px; color: #333; }
          h1 { color: #D90429; text-align: center; border-bottom: 2px solid #D90429; padding-bottom: 10px; }
          h2 { color: #1D3557; margin-top: 30px; border-bottom: 1px solid #ccc; padding-bottom: 5px; }
          .section { margin-bottom: 20px; }
          table { width: 100%; border-collapse: collapse; margin-top: 10px; }
          th, td { border: 1px solid #ddd; padding: 8px; text-align: center; }
          th { background-color: #f2f2f2; }
          .field { margin: 5px 0; }
          .field strong { color: #555; display: inline-block; width: 150px; }
        </style>
      </head>
      <body>
        <h1>WFA Incident Report (SOAP Note)</h1>
        <div class="field"><strong>Date/Time:</strong> ${new Date(state.incidentDate).toLocaleString()}</div>
        <div class="field"><strong>Patient Name:</strong> ${state.patientName || 'N/A'}</div>
        <div class="field"><strong>Age / Sex:</strong> ${state.patientAge || 'N/A'} / ${state.patientGender || 'N/A'}</div>
        <div class="field"><strong>Location:</strong> ${state.location || 'N/A'}</div>
        <div class="field"><strong>Type:</strong> ${state.mechanism || 'N/A'}</div>
        
        <div class="section">
          <h2>Subjective (Chief Complaint)</h2>
          <p>${state.chiefComplaint || 'None recorded'}</p>
        </div>

        <div class="section">
          <h2>Objective - Primary Assessment</h2>
          <div class="field"><strong>Airway:</strong> ${state.airway || 'N/A'}</div>
          <div class="field"><strong>Breathing:</strong> ${state.breathing || 'N/A'}</div>
          <div class="field"><strong>Circulation:</strong> ${state.circulation || 'N/A'}</div>
          <div class="field"><strong>Disability (LOR):</strong> ${state.disability || 'N/A'}</div>
          <div class="field"><strong>Environment:</strong> ${state.environment || 'N/A'}</div>
        </div>

        <div class="section">
          <h2>History (SAMPLE)</h2>
          <div class="field"><strong>Symptoms (S):</strong> ${state.symptoms || 'N/A'}</div>
          <div class="field"><strong>Allergies (A):</strong> ${state.allergies || 'N/A'}</div>
          <div class="field"><strong>Medications (M):</strong> ${state.medications || 'N/A'}</div>
          <div class="field"><strong>Pert. History (P):</strong> ${state.pertinentHistory || 'N/A'}</div>
          <div class="field"><strong>Last In/Out (L):</strong> ${state.lastInOut || 'N/A'}</div>
          <div class="field"><strong>Events (E):</strong> ${state.events || 'N/A'}</div>
        </div>

        <div class="section">
          <h2>Vitals Log</h2>
          ${state.vitalsLog && state.vitalsLog.length > 0 ? `
            <table>
              <tr><th>Time</th><th>LOR</th><th>HR</th><th>RR</th><th>SCTM</th><th>BP</th><th>Pupils</th></tr>
              ${vitalsHtml}
            </table>
          ` : '<p>No vitals recorded.</p>'}
        </div>

        <div class="section">
          <h2>Head-to-Toe Exam</h2>
          <p>${state.examFindings || 'No remarkable findings recorded.'}</p>
        </div>

        ${appendixHtml}
      </body>
    </html>
  `;
};

export const exportReportPDF = async (state: HistoricalReport | any) => {
  try {
    const html = generateHtmlForReport(state);
    
    if (Platform.OS === 'web') {
      const printWindow = (window as any).open('', '_blank');
      if (printWindow) {
        printWindow.document.write(html);
        printWindow.document.close();
        setTimeout(() => {
          printWindow.print();
        }, 300);
      } else {
        Alert.alert('Popup Blocked', 'Please permit popups for this site to export PDFs.');
      }
    } else {
      const { uri } = await Print.printToFileAsync({ html });
      const canShare = await Sharing.isAvailableAsync();
      
      if (canShare) {
        await Sharing.shareAsync(uri, { UTI: '.pdf', mimeType: 'application/pdf', dialogTitle: 'Share WFA Incident Report' });
      } else {
        Alert.alert('Sharing Unavailable', 'PDF generated but sharing is not available on this device.');
      }
    }
  } catch (error) {
    console.error(error);
    Alert.alert('Error', 'Failed to generate or share PDF.');
  }
};

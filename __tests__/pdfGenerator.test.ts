import { generateHtmlForReport } from '../utils/pdfGenerator';

describe('pdfGenerator', () => {
  const dummyState = {
    incidentDate: 1712000000000,
    patientName: 'Test Patient',
    patientAge: '45',
    patientGender: 'M',
    location: '123 Fake Forest Trail',
    mechanism: 'MOI',
    chiefComplaint: 'Twisted Ankle',
    airway: 'Clear',
    breathing: 'Normal',
    circulation: 'Pulse strong',
    disability: 'A&O x4',
    environment: 'Cold and rainy',
    symptoms: 'Pain in right ankle',
    allergies: 'None',
    medications: 'None',
    pertinentHistory: 'Previous sprain right ankle',
    lastInOut: 'Ate granola bar 1hr ago',
    events: 'Slipped on wet rock',
    vitalsLog: [
      {
        time: '14:30',
        lor: 'A&O x4',
        hr: '90',
        rr: '18',
        sctm: 'P/W/D',
        bp: '120/80',
        pupils: 'PERRL',
      },
      {
        time: '14:45',
        lor: 'A&O x4',
        hr: '85',
        rr: '16',
        sctm: 'P/W/D',
        bp: '118/78',
        pupils: 'PERRL',
        imageUri: 'file://path/to/test/image.jpg'
      }
    ],
    examFindings: 'Swelling on lateral right ankle. CMS intact.',
  };

  test('generates HTML string with core report data', () => {
    const html = generateHtmlForReport(dummyState);
    
    expect(html).toContain('WFA Incident Report (SOAP Note)');
    expect(html).toContain('Test Patient');
    expect(html).toContain('123 Fake Forest Trail');
    expect(html).toContain('Twisted Ankle');
  });

  test('generates Vitals Log table correctly', () => {
    const html = generateHtmlForReport(dummyState);
    
    expect(html).toContain('14:30');
    expect(html).toContain('90');
    expect(html).toContain('14:45');
    expect(html).toContain('118/78');
  });

  test('handles missing optional fields gracefully', () => {
    const emptyState = {
      incidentDate: 1712000000000,
      vitalsLog: []
    };
    
    const html = generateHtmlForReport(emptyState);
    expect(html).toContain('N/A');
    expect(html).toContain('No vitals recorded.');
  });

  test('generates Image Appendix if vitals log contains images', () => {
    const html = generateHtmlForReport(dummyState);
    expect(html).toContain('Image Appendix');
    expect(html).toContain('file://path/to/test/image.jpg');
    
    // Check missing images
    const emptyState = {
      incidentDate: 1712000000000,
      vitalsLog: [{ time: '12:00' }]
    };
    const html2 = generateHtmlForReport(emptyState);
    expect(html2).not.toContain('Image Appendix');
  });
});

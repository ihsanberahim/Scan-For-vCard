import { ContactInfo } from "../types";

export const generateVCard = (contact: ContactInfo): string => {
  const { 
    firstName, 
    lastName, 
    title, 
    company, 
    mobilePhone, 
    workPhone, 
    email, 
    website, 
    address 
  } = contact;

  // VCard 3.0 Format
  const vcard = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `N:${lastName};${firstName};;;`,
    `FN:${firstName} ${lastName}`,
    company ? `ORG:${company}` : '',
    title ? `TITLE:${title}` : '',
    mobilePhone ? `TEL;TYPE=CELL:${mobilePhone}` : '',
    workPhone ? `TEL;TYPE=WORK:${workPhone}` : '',
    email ? `EMAIL;TYPE=WORK:${email}` : '',
    website ? `URL:${website}` : '',
    address ? `ADR;TYPE=WORK:;;${address};;;;` : '',
    'END:VCARD'
  ];

  // Filter out empty lines and join
  return vcard.filter(line => line !== '').join('\n');
};

export const downloadVCard = (vCardData: string, filename: string) => {
  const blob = new Blob([vCardData], { type: 'text/vcard;charset=utf-8' });
  const url = window.URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', `${filename}.vcf`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};
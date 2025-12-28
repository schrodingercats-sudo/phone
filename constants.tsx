import React from 'react';
import { Contact, CallLog } from './types';

export const THEME = {
  bg: 'bg-[#121212]', // Main background
  surface: 'bg-[#1E1F23]', // Card/List item background
  surfaceHighlight: 'bg-[#2C2C2C]',
  primaryText: 'text-[#E2E2E2]',
  secondaryText: 'text-[#9AA0A6]',
  accentGreen: 'bg-[#6DD58C]', // Call button
  accentPurple: 'bg-[#3F3847]', // Active tab
  accentPurpleText: 'text-[#D0BCFF]',
};

export const CONTACTS: Contact[] = [
  { id: '1', name: 'Mom', number: '+91 98765 43210', type: 'mobile', avatarColor: 'bg-red-700', isFavorite: true },
  { id: '2', name: 'My Father', number: '7984586496', type: 'mobile', avatarColor: 'bg-blue-400', isFavorite: true },
  { id: '3', name: 'My Mother', number: '+91 91234 56789', type: 'mobile', avatarColor: 'bg-pink-600', isFavorite: true },
  { id: '4', name: 'Saumil', number: '+919016144228', type: 'mobile', avatarColor: 'bg-blue-600' },
  { id: '5', name: 'Parth', number: '+916353281799', type: 'mobile', avatarColor: 'bg-gray-200' }, // Image placeholder logic handled in component
  { id: '6', name: 'Pratham', number: '+91 91736 14209', type: 'mobile', avatarColor: 'bg-teal-700' },
  { id: '7', name: 'Viren Parul', number: '9998444381', type: 'mobile', avatarColor: 'bg-yellow-700' },
  { id: '8', name: 'Vasant Dadu', number: '9879430803', type: 'mobile', avatarColor: 'bg-teal-600' },
  { id: '9', name: 'Shiven Pu', number: '+918735011806', type: 'mobile', avatarColor: 'bg-indigo-600' },
];

export const HISTORY_TODAY: CallLog[] = [
  { id: 'h1', contactId: '5', name: 'Parth', number: 'Mobile', time: '32 min ago', status: 'outgoing', sim: 'HD' },
  { id: 'h2', contactId: 'x', name: 'Samarjit EMI', number: 'Mobile', time: '34 min ago', status: 'missed', sim: 'HD' },
  { id: 'h3', contactId: '1', name: 'Mom', number: 'Mobile', time: '51 min ago', status: 'incoming', sim: 'HD' },
  { id: 'h4', contactId: '4', name: 'Saumil', number: 'Mobile', time: '5:06 pm', status: 'missed', callCount: 3, sim: 'HD' },
  { id: 'h5', contactId: '8', name: 'Vasant Dadu', number: 'Mobile', time: '1:11 pm', status: 'incoming', sim: '' },
  { id: 'h6', contactId: '6', name: 'Pratham', number: 'Mobile', time: '12:20 pm', status: 'incoming', callCount: 3, sim: 'HD' },
];

export const HISTORY_YESTERDAY: CallLog[] = [
  { id: 'h7', contactId: '7', name: 'Viren Parul', number: 'Mobile', time: 'Sat, 8:58 pm', status: 'incoming', sim: '' },
  { id: 'h8', contactId: '4', name: 'Saumil', number: 'Mobile', time: 'Sat, 8:14 pm', status: 'missed', sim: 'HD' },
  { id: 'h9', contactId: '5', name: 'Parth', number: 'Mobile', time: 'Sat, 4:15 pm', status: 'incoming', sim: 'HD' },
];

export const KEYPAD_NUMBERS = [
  { digit: '1', letters: '➿' }, // Voicemail icon approx
  { digit: '2', letters: 'ABC' },
  { digit: '3', letters: 'DEF' },
  { digit: '4', letters: 'GHI' },
  { digit: '5', letters: 'JKL' },
  { digit: '6', letters: 'MNO' },
  { digit: '7', letters: 'PQRS' },
  { digit: '8', letters: 'TUV' },
  { digit: '9', letters: 'WXYZ' },
  { digit: '*', letters: '' },
  { digit: '0', letters: '+' },
  { digit: '#', letters: '' },
];

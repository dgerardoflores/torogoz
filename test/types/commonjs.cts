import torogoz = require('torogoz');
const names: string[] = torogoz.Torogoz.getDepartments().map(d => d.name);
const type: torogoz.DocumentType = torogoz.TypeDocuments.NIT;
void [names, type];
const nrcValid: boolean = torogoz.Torogoz.validateNrcFormat('177368-2');
void nrcValid;
import dui = require('torogoz/dui');
const validDui: boolean = dui.validateDui('000162975');
void validDui;
import documents = require('torogoz/documents');
const inspected = documents.inspectDocument({ typeDocument: 'DUI', document: '000162975' });
void inspected;

import phone = require('torogoz/phone');
const phoneValid: boolean = phone.validatePhone('22223333');
void phoneValid;

import holidays = require('torogoz/holidays');
const isDayOff: boolean = holidays.isHoliday('2027-12-25');
void isDayOff;

const duiInspection: dui.DuiInspection = dui.inspectDui('00016297-6');
import nit = require('torogoz/nit');
const nitInspection: nit.NitInspection = nit.inspectNit('06140507071048');
import territory = require('torogoz/territory');
const territoryDepartment: territory.Department = territory.getDepartments()[0];
const territoryDistrict: territory.District | null = territory.getDistrict('06-23-14');
void [duiInspection, nitInspection, territoryDepartment, territoryDistrict];

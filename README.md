<div align="center">
  <img src="https://raw.githubusercontent.com/dgerardoflores/torogoz/main/.github/torogoz.png" width="112" alt="Torogoz">
  <h1>Torogoz</h1>
  <p>JavaScript and TypeScript utilities for El Salvador.<br>
  Utilidades de JavaScript y TypeScript para El Salvador.</p>
  <p>
    <a href="https://www.npmjs.com/package/torogoz"><img src="https://img.shields.io/npm/v/torogoz?style=flat-square" alt="Versión npm"></a>
    <a href="https://www.npmjs.com/package/torogoz"><img src="https://img.shields.io/npm/dm/torogoz?style=flat-square" alt="Descargas mensuales"></a>
    <a href="https://github.com/dgerardoflores/torogoz"><img src="https://img.shields.io/github/stars/dgerardoflores/torogoz?style=flat-square" alt="Estrellas GitHub"></a>
    <a href="https://github.com/dgerardoflores/torogoz/blob/main/LICENSE"><img src="https://img.shields.io/badge/license-ISC-blue?style=flat-square" alt="Licencia ISC"></a>
  </p>
  <p><a href="https://www.npmjs.com/package/torogoz">npm</a> · <a href="https://github.com/dgerardoflores/torogoz">GitHub</a> · <a href="https://github.com/dgerardoflores/torogoz/blob/main/docs/api.md">API</a> · <a href="https://github.com/dgerardoflores/torogoz/blob/main/docs/examples.md">Examples / Ejemplos</a></p>
</div>

## Installation / Instalación

Requires Node.js `>=18.20`. / Requiere Node.js `>=18.20`.

**npm**
```sh
npm install torogoz
```

**Yarn**
```sh
yarn add torogoz
```

**pnpm**
```sh
pnpm add torogoz
```

## Quick Start / Inicio rápido

```js
import { validateDui, inspectDui } from 'torogoz/dui';

validateDui('00016297-5'); // true
inspectDui('00016297-6').reason; // 'INVALID_CHECK_DIGIT'
```

## Features / Funciones

- DUI, NIT, NRC and driving licence checks. / Validación de DUI, NIT, NRC y licencia de conducir.
- Departments, municipalities, districts and phone numbers. / Departamentos, municipios, distritos y teléfonos.
- DTE catalogs and holidays. / Catálogos DTE y asuetos.
- ESM, CommonJS and TypeScript subpath exports. / Subrutas ESM, CommonJS y TypeScript.

## Notes / Notas

Checks run locally. NRC validation covers format only; DTE catalog checks do not validate a complete DTE. / Las comprobaciones son locales. El NRC solo valida formato y los catálogos no validan un DTE completo.

## API examples / Ejemplos de la API

Each public function has an example below. Inputs are illustrative. Document fixtures can coincide with real identifiers, so use them only in tests. / Cada función pública tiene un ejemplo. Los datos son ilustrativos y los identificadores de prueba podrían coincidir con documentos reales.

### DUI

```js
import {
  normalizeDui, formatDui, calculateDuiCheckDigit, validateDui,
  inspectDui, createDuiFixture
} from 'torogoz/dui';

normalizeDui('000162975'); // '00016297-5'
formatDui('000162975'); // '00016297-5' (alias)
calculateDuiCheckDigit('00016297'); // '5'
validateDui('00016297-5'); // true
inspectDui('00016297-6'); // valid: false, reason: 'INVALID_CHECK_DIGIT'
createDuiFixture('00016297'); // '00016297-5'
```

### NIT

```js
import {
  normalizeNit, calculateNitCheckDigit, inspectNit, validateNit, createNitFixture
} from 'torogoz/nit';

normalizeNit('06140507071048'); // '0614-050707-104-8'
calculateNitCheckDigit('0614-050707-104'); // '8'
inspectNit('06140507071048'); // valid: true, kind: 'nit'
validateNit('06140507071048'); // true
createNitFixture('0614-050707-104'); // '0614-050707-104-8'
```

### NRC

```js
import { compactNrc, normalizeNrc, validateNrcFormat, inspectNrc } from 'torogoz/nrc';

compactNrc('177368-2'); // '1773682'
normalizeNrc('1773682'); // '177368-2'
validateNrcFormat('177368-2'); // true (format only / solo formato)
inspectNrc('177368-2'); // valid: true, expectedCheckDigit: null
```

### Driving licence / Licencia de conducir

```js
import {
  inspectLicense, normalizeLicense, validateLicense, normalizeLicenseControl
} from 'torogoz/license';

inspectLicense('00016297-5'); // valid: true, kind: 'dui'
normalizeLicense('000162975'); // '00016297-5'
validateLicense('00016297-5'); // true (identifier check / comprobación del identificador)
normalizeLicenseControl('000123'); // '123'
```

### Documents / Documentos

```js
import { inspectDocument } from 'torogoz/documents';
import { TypeDocuments, Torogoz } from 'torogoz';

inspectDocument({ typeDocument: TypeDocuments.NRC, document: '177368-2' });
Torogoz.validateDocument({ typeDocument: TypeDocuments.DUI, document: '00016297-5' });
```

NRC checks format only. A licence check validates the supplied DUI or NIT identifier and does not confirm issuance or validity. / El NRC solo comprueba formato. La licencia comprueba el identificador DUI o NIT y no confirma emisión ni vigencia.

### Phone / Teléfonos

```js
import { validatePhone, formatPhone, inspectPhone, getPhoneType } from 'torogoz/phone';

validatePhone('+503 - 7890 1234'); // true
formatPhone('78901234', 'e164'); // '+50378901234'
inspectPhone('7890-1234'); // valid: true, type: 'mobile'
getPhoneType('2222-3333'); // 'fixed'
```

### Territory / División territorial

```js
import {
  getDepartments, getCurrentMunicipalities, getDistricts, getDistrict,
  getMunicipalities, getLegacyMunicipalities
} from 'torogoz/territory';

getDepartments(); // Department[] / lista de departamentos
getCurrentMunicipalities('06'); // Municipalities of San Salvador / municipios de San Salvador
getDistricts('06-23'); // Districts of San Salvador Centro / distritos de San Salvador Centro
getDistrict('06-23-14'); // District named 'San Salvador' / distrito San Salvador
// Deprecated methods for historical data / Métodos obsoletos para datos históricos
getMunicipalities('06'); // Deprecated historical catalogue / catálogo histórico obsoleto
getLegacyMunicipalities('06'); // Deprecated historical catalogue / catálogo histórico obsoleto
```

### Holidays / Asuetos

```js
import { HOLIDAY_SOURCES, getHolidays, isHoliday } from 'torogoz/holidays';

console.log(HOLIDAY_SOURCES);
getHolidays(2027); // Holiday[] / lista de asuetos
isHoliday('2027-12-25'); // true
isHoliday('2027-08-03', { locality: 'san-salvador' }); // true
```

### DTE catalogs / Catálogos DTE

```js
import {
  DTE_CATALOG_METADATA, listDteCatalogs, getDteCatalog,
  findDteEntries, validateDteCatalogFields
} from 'torogoz/dte';

console.log(DTE_CATALOG_METADATA);
listDteCatalogs(); // List of catalog IDs, names and counts / IDs, nombres y cantidades
getDteCatalog('CAT-002'); // Catalog with entries / catálogo con entradas
findDteEntries('CAT-017', '01'); // Matching entries / entradas coincidentes
validateDteCatalogFields({ identificacion: { tipoDte: '01', ambiente: '00' } }); // { valid: true, issues: [] }
```

This checks catalog fields present in supported DTEs. It does not validate the full schema, signature or acceptance by the tax authority. / Comprueba campos de catálogo presentes en DTE compatibles. No valida el esquema completo, la firma ni la aceptación de Hacienda.

### Torogoz class / Clase Torogoz

The class provides these static methods. / La clase ofrece estos métodos estáticos.

<details>
<summary>Show all static methods / Mostrar todos los métodos estáticos</summary>

```js
import { Torogoz, TypeDocuments } from 'torogoz';

Torogoz.validateDocument({ typeDocument: TypeDocuments.DUI, document: '00016297-5' });
Torogoz.inspectDocument({ typeDocument: TypeDocuments.NRC, document: '177368-2' });
Torogoz.inspectDui('00016297-6');
Torogoz.formatDui('000162975');
Torogoz.normalizeDui('000162975');
Torogoz.calculateDuiCheckDigit('00016297');
Torogoz.normalizeNit('06140507071048');
Torogoz.calculateNitCheckDigit('0614-050707-104');
Torogoz.inspectNit('06140507071048');
Torogoz.inspectNrc('177368-2');
Torogoz.normalizeNrc('1773682');
Torogoz.compactNrc('177368-2');
Torogoz.validateNrcFormat('177368-2');
Torogoz.inspectLicense('00016297-5');
Torogoz.normalizeLicense('000162975');
Torogoz.validateLicense('00016297-5');
Torogoz.normalizeLicenseControl('000123');
Torogoz.validatePhone('7890-1234');
Torogoz.formatPhone('78901234', 'e164');
Torogoz.inspectPhone('7890-1234');
Torogoz.getPhoneType('2222-3333');
Torogoz.getDepartments();
Torogoz.getCurrentMunicipalities('06');
Torogoz.getDistricts('06-23');
Torogoz.getDistrict('06-23-14');
Torogoz.getMunicipalities('06');
Torogoz.getLegacyMunicipalities('06');
Torogoz.getHolidays(2027);
Torogoz.isHoliday('2027-12-25'); // true
```

</details>

## Documentation / Documentación

[Examples](https://github.com/dgerardoflores/torogoz/blob/main/docs/examples.md) · [API](https://github.com/dgerardoflores/torogoz/blob/main/docs/api.md) · [Frameworks](https://github.com/dgerardoflores/torogoz/blob/main/docs/integration.md) · [Data sources](https://github.com/dgerardoflores/torogoz/blob/main/docs/data-sources.md)

## Bundle size / Tamaño

<details>
<summary>Measured ESM bundles / Bundles ESM medidos</summary>

<!-- bundle-size:start -->
| ESM | Minificado | Gzip | Brotli |
| --- | ---: | ---: | ---: |
| `holidays` | 3196 B | 1491 B | 1342 B |
| `phone` | 1001 B | 534 B | 464 B |
| `dui` | 830 B | 438 B | 380 B |
| `nit` | 2258 B | 954 B | 842 B |
| `nrc` | 485 B | 310 B | 251 B |
| `license` | 2408 B | 965 B | 848 B |
| `documents` | 3168 B | 1217 B | 1069 B |
| `dte` | 138298 B | 26762 B | 22563 B |
| `territory` | 12603 B | 4452 B | 3835 B |
| `torogoz` | 22449 B | 7901 B | 6881 B |
<!-- bundle-size:end -->

Run / Ejecuta `pnpm run size:readme` to update.

</details>

## Development / Desarrollo

```sh
pnpm install --frozen-lockfile
pnpm test
```

## License / Licencia

[ISC](https://opensource.org/license/isc).

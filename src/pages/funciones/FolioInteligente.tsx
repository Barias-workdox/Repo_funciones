import { useState, useMemo } from 'react';
import { PageHeader } from '../../components/PageHeader';

type Attribute = {
  id: string;
  label: string;
  description: string;
  examples: string[];
};

const AVAILABLE_ATTRIBUTES: Attribute[] = [
  {
    id: 'tipo_contrato',
    label: 'Tipo de Contrato',
    description: 'Clasificacion del tipo contractual',
    examples: ['NDA', 'SRV', 'ARR', 'LAB', 'COM'],
  },
  {
    id: 'fecha',
    label: 'Fecha del Documento',
    description: 'Fecha de creacion o firma',
    examples: ['2024', '202403', '20240315'],
  },
  {
    id: 'parte',
    label: 'Parte (Empresa)',
    description: 'Empresa que emite el contrato',
    examples: ['ACME', 'WDX', 'GLB'],
  },
  {
    id: 'contraparte',
    label: 'Contraparte',
    description: 'Empresa o persona contratada',
    examples: ['PROV01', 'CLI42', 'EXT07'],
  },
  {
    id: 'sucursal',
    label: 'Sucursal',
    description: 'Oficina o sede regional',
    examples: ['SCL', 'LIM', 'BOG', 'MDE'],
  },
  {
    id: 'area',
    label: 'Area / Departamento',
    description: 'Area responsable del contrato',
    examples: ['LEG', 'FIN', 'OPS', 'RRHH'],
  },
  {
    id: 'pais',
    label: 'Pais',
    description: 'Jurisdiccion del contrato',
    examples: ['CL', 'PE', 'CO', 'MX'],
  },
  {
    id: 'moneda',
    label: 'Moneda',
    description: 'Moneda principal del contrato',
    examples: ['USD', 'CLP', 'UF', 'EUR'],
  },
];

const SEPARATORS = [
  { value: '-', label: 'Guion (-)' },
  { value: '/', label: 'Slash (/)' },
  { value: '.', label: 'Punto (.)' },
  { value: '_', label: 'Guion bajo (_)' },
];

type DateFormat = 'YYYY' | 'YYYYMM' | 'YYYYMMDD';

const DATE_FORMATS: { value: DateFormat; label: string; example: string }[] = [
  { value: 'YYYY', label: 'Solo ano', example: '2024' },
  { value: 'YYYYMM', label: 'Ano y mes', example: '202403' },
  { value: 'YYYYMMDD', label: 'Completa', example: '20240315' },
];

const SAMPLE_DOCUMENTS = [
  {
    tipo_contrato: 'NDA',
    fecha: { YYYY: '2024', YYYYMM: '202401', YYYYMMDD: '20240115' },
    parte: 'ACME',
    contraparte: 'PROV01',
    sucursal: 'SCL',
    area: 'LEG',
    pais: 'CL',
    moneda: 'USD',
    nombre: 'Acuerdo de Confidencialidad — Proveedor TI',
  },
  {
    tipo_contrato: 'SRV',
    fecha: { YYYY: '2024', YYYYMM: '202403', YYYYMMDD: '20240308' },
    parte: 'WDX',
    contraparte: 'CLI42',
    sucursal: 'LIM',
    area: 'OPS',
    pais: 'PE',
    moneda: 'USD',
    nombre: 'Contrato de Servicios — Consultoria Cloud',
  },
  {
    tipo_contrato: 'ARR',
    fecha: { YYYY: '2025', YYYYMM: '202501', YYYYMMDD: '20250120' },
    parte: 'GLB',
    contraparte: 'EXT07',
    sucursal: 'BOG',
    area: 'FIN',
    pais: 'CO',
    moneda: 'CLP',
    nombre: 'Contrato de Arriendo — Oficina Regional',
  },
];

function padSequential(n: number, digits: number): string {
  return String(n).padStart(digits, '0');
}

function buildFolio(
  doc: (typeof SAMPLE_DOCUMENTS)[number],
  selectedAttrs: string[],
  separator: string,
  digits: number,
  dateFormat: DateFormat,
  seq: number,
): string {
  const parts = selectedAttrs.map((attrId) => {
    if (attrId === 'fecha') return doc.fecha[dateFormat];
    return doc[attrId as keyof typeof doc] as string;
  });
  parts.push(padSequential(seq, digits));
  return parts.join(separator);
}

// Design System tokens (v3 light theme primitives + semantics)
// Source: @webdoxclm/design-system/themes/v3/tokens/primitives
const tokens = {
  // Brand (blue)
  brand: '#334199',         // blue100 → brand
  brandBase: '#F4F5FA',     // blue0 → brandBase
  brandWashed: '#EBEDFF',   // blue10 → brandWashed
  brandSubtle: '#DADDFB',   // blue20 → brandSubtle
  brandDepressed: '#A3AEF5', // blue40 → brandDepressed
  brandSubdued: '#5363CA',  // blue80 → brandSubdued
  brandMedium: '#0D1C77',   // blue120 → brandMedium
  brandStrong: '#001133',   // blue140 → brandStrong
  // Neutral (gray)
  neutralBase: '#F4F5F6',   // gray0 → neutralBase
  neutralWashed: '#EDEEF3', // gray10 → neutralWashed
  neutralSubtle: '#E0E3EB', // gray20 → neutralSubtle / strokeDefault
  neutralDepressed: '#B4BAC5', // gray40 → neutralDepressed
  neutralSubdued: '#69768B',  // gray80 → neutralSubdued
  neutral: '#52617A',       // gray100 → neutral
  neutralMedium: '#283242', // gray120 → neutralMedium
  neutralStrong: '#171A1C', // gray140 → neutralStrong
  // Surfaces
  surfaceMain: '#FFFFFF',   // base
};

// Semantic aliases for readability
const BRAND = tokens.brand;
const BRAND_BG = tokens.brandBase;
const BRAND_LIGHT = tokens.brandSubtle;
const BORDER = tokens.neutralSubtle;
const TEXT_PRIMARY = tokens.neutralStrong;
const TEXT_SECONDARY = tokens.neutral;
const TEXT_MUTED = tokens.neutralSubdued;

export default function FolioInteligente() {
  const [activeTab, setActiveTab] = useState<'config' | 'preview'>('config');
  const [selectedAttrs, setSelectedAttrs] = useState<string[]>([
    'tipo_contrato',
    'fecha',
    'parte',
  ]);
  const [maxAttrs, setMaxAttrs] = useState(4);
  const [separator, setSeparator] = useState('-');
  const [digits, setDigits] = useState(3);
  const [dateFormat, setDateFormat] = useState<DateFormat>('YYYY');

  const setAttrAtPosition = (index: number, attrId: string) => {
    setSelectedAttrs((prev) => {
      const next = [...prev];
      if (attrId === '') {
        return next.slice(0, index);
      }
      const existingIndex = next.indexOf(attrId);
      if (existingIndex !== -1 && existingIndex !== index) {
        next[existingIndex] = next[index] || '';
      }
      next[index] = attrId;
      while (next.length > 0 && next[next.length - 1] === '') next.pop();
      return next;
    });
  };

  const selectedAttrObjects = useMemo(
    () =>
      selectedAttrs
        .map((id) => AVAILABLE_ATTRIBUTES.find((a) => a.id === id)!)
        .filter(Boolean),
    [selectedAttrs],
  );

  const sampleFolio = useMemo(() => {
    if (selectedAttrs.length === 0) return null;
    return buildFolio(SAMPLE_DOCUMENTS[0], selectedAttrs, separator, digits, dateFormat, 1);
  }, [selectedAttrs, separator, digits, dateFormat]);

  return (
    <div>
      <PageHeader
        title="Folio Inteligente"
        tabs={[
          { id: 'config', label: 'Configuracion' },
          { id: 'preview', label: 'Previsualizacion' },
        ]}
        activeTab={activeTab}
        onTabChange={(id) => setActiveTab(id as 'config' | 'preview')}
      />

      {activeTab === 'config' && (
      <>
      {/* Preview card — full width */}
      <div
        style={{
          border: `1px solid ${BORDER}`,
          borderRadius: 8,
          padding: 28,
          marginBottom: 20,
        }}
      >
        <div style={{ fontWeight: 600, fontSize: 14, color: BRAND, marginBottom: 4 }}>
          Vista previa del folio
        </div>
        <p style={{ fontSize: 13, color: TEXT_SECONDARY, margin: '0 0 20px' }}>
          Resultado del identificador compuesto segun la configuracion actual.
        </p>

        {sampleFolio ? (
          <div
            style={{
              background: BRAND_BG,
              border: `1px solid ${BRAND_LIGHT}`,
              borderRadius: 8,
              padding: '20px 24px',
            }}
          >
            <div
              style={{
                fontFamily: 'monospace',
                fontSize: 24,
                fontWeight: 700,
                color: BRAND,
                letterSpacing: '0.03em',
              }}
            >
              {sampleFolio}
            </div>
            <div style={{ display: 'flex', gap: 6, marginTop: 14, flexWrap: 'wrap' }}>
              {selectedAttrObjects.map((attr) => (
                <span
                  key={attr.id}
                  style={{
                    display: 'inline-block',
                    padding: '2px 10px',
                    borderRadius: 4,
                    fontSize: 11,
                    fontWeight: 500,
                    background: BRAND_LIGHT,
                    color: BRAND,
                  }}
                >
                  {attr.label}
                </span>
              ))}
              <span
                style={{
                  display: 'inline-block',
                  padding: '2px 10px',
                  borderRadius: 4,
                  fontSize: 11,
                  fontWeight: 500,
                  background: tokens.neutralBase,
                  color: TEXT_MUTED,
                }}
              >
                Secuencial
              </span>
            </div>
          </div>
        ) : (
          <div
            style={{
              background: tokens.neutralBase,
              border: `1px dashed ${BORDER}`,
              borderRadius: 8,
              padding: '20px',
              textAlign: 'center',
              color: TEXT_MUTED,
              fontSize: 13,
            }}
          >
            Selecciona al menos un atributo para generar el folio.
          </div>
        )}
      </div>

      {/* Config + Composition — side by side */}
      <div
        style={{
          display: 'flex',
          gap: 20,
          marginBottom: 20,
          alignItems: 'flex-start',
        }}
      >
        {/* Configuration card */}
        <div
          style={{
            flex: 1,
            border: `1px solid ${BORDER}`,
            borderRadius: 8,
            padding: 28,
          }}
        >
          <div style={{ fontWeight: 600, fontSize: 14, color: BRAND, marginBottom: 4 }}>
            Configuracion general
          </div>
          <p style={{ fontSize: 13, color: TEXT_SECONDARY, margin: '0 0 20px' }}>
            Define el formato base del folio: separador, digitos y cantidad de segmentos.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div>
              <label
                style={{
                  display: 'block',
                  fontSize: 13,
                  fontWeight: 500,
                  color: TEXT_PRIMARY,
                  marginBottom: 6,
                }}
              >
                Separador
              </label>
              <select
                style={{
                  width: '100%',
                  padding: '9px 12px',
                  borderRadius: 6,
                  border: `1px solid ${BORDER}`,
                  fontSize: 14,
                  color: TEXT_PRIMARY,
                  background: tokens.surfaceMain,
                  outline: 'none',
                }}
                value={separator}
                onChange={(e) => setSeparator(e.target.value)}
              >
                {SEPARATORS.map((s) => (
                  <option key={s.value} value={s.value}>
                    {s.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label
                style={{
                  display: 'block',
                  fontSize: 13,
                  fontWeight: 500,
                  color: TEXT_PRIMARY,
                  marginBottom: 6,
                }}
              >
                Digitos del secuencial
              </label>
              <select
                style={{
                  width: '100%',
                  padding: '9px 12px',
                  borderRadius: 6,
                  border: `1px solid ${BORDER}`,
                  fontSize: 14,
                  color: TEXT_PRIMARY,
                  background: tokens.surfaceMain,
                  outline: 'none',
                }}
                value={digits}
                onChange={(e) => setDigits(Number(e.target.value))}
              >
                {[2, 3, 4, 5, 6].map((d) => (
                  <option key={d} value={d}>
                    {d} digitos ({padSequential(1, d)})
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label
                style={{
                  display: 'block',
                  fontSize: 13,
                  fontWeight: 500,
                  color: TEXT_PRIMARY,
                  marginBottom: 6,
                }}
              >
                Cantidad de atributos
              </label>
              <select
                style={{
                  width: '100%',
                  padding: '9px 12px',
                  borderRadius: 6,
                  border: `1px solid ${BORDER}`,
                  fontSize: 14,
                  color: TEXT_PRIMARY,
                  background: tokens.surfaceMain,
                  outline: 'none',
                }}
                value={maxAttrs}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  setMaxAttrs(val);
                  setSelectedAttrs((prev) => prev.slice(0, val));
                }}
              >
                {[1, 2, 3, 4, 5, 6].map((n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
              </select>
            </div>
            {selectedAttrs.includes('fecha') && (
              <div>
                <label
                  style={{
                    display: 'block',
                    fontSize: 13,
                    fontWeight: 500,
                    color: TEXT_PRIMARY,
                    marginBottom: 6,
                  }}
                >
                  Formato de fecha
                </label>
                <select
                  style={{
                    width: '100%',
                    padding: '9px 12px',
                    borderRadius: 6,
                    border: `1px solid ${BORDER}`,
                    fontSize: 14,
                    color: TEXT_PRIMARY,
                    background: tokens.surfaceMain,
                    outline: 'none',
                  }}
                  value={dateFormat}
                  onChange={(e) => setDateFormat(e.target.value as DateFormat)}
                >
                  {DATE_FORMATS.map((f) => (
                    <option key={f.value} value={f.value}>
                      {f.label} ({f.example})
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>
        </div>

        {/* Composition card */}
        <div
          style={{
            flex: 1,
            border: `1px solid ${BORDER}`,
            borderRadius: 8,
            padding: 28,
          }}
        >
        <div style={{ fontWeight: 600, fontSize: 14, color: BRAND, marginBottom: 4 }}>
          Composicion del folio
        </div>
        <p style={{ fontSize: 13, color: TEXT_SECONDARY, margin: '0 0 20px' }}>
          Selecciona y ordena los atributos que compondran cada segmento del identificador.
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {Array.from({ length: maxAttrs }).map((_, i) => {
            const currentValue = selectedAttrs[i] || '';
            const currentAttr = AVAILABLE_ATTRIBUTES.find((a) => a.id === currentValue);
            const usedIds = selectedAttrs.filter((_, j) => j !== i);
            const isDisabled = i > 0 && !selectedAttrs[i - 1];
            const isSelected = !!currentValue;

            return (
              <div
                key={i}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  padding: '14px 16px',
                  borderRadius: 8,
                  border: isSelected
                    ? `2px solid ${BRAND}`
                    : `1px solid ${BORDER}`,
                  background: isSelected ? BRAND_BG : '#fff',
                  opacity: isDisabled ? 0.4 : 1,
                  transition: 'all 0.15s',
                }}
              >
                <div style={{ flex: 1 }}>
                  <select
                    style={{
                      width: '100%',
                      padding: '8px 12px',
                      borderRadius: 6,
                      border: `1px solid ${isSelected ? BRAND_LIGHT : BORDER}`,
                      fontSize: 14,
                      fontWeight: isSelected ? 500 : 400,
                      color: isSelected ? TEXT_PRIMARY : TEXT_MUTED,
                      background: tokens.surfaceMain,
                      outline: 'none',
                    }}
                    value={currentValue}
                    onChange={(e) => setAttrAtPosition(i, e.target.value)}
                    disabled={isDisabled}
                  >
                    <option value="">— Seleccionar atributo —</option>
                    {AVAILABLE_ATTRIBUTES.map((attr) => (
                      <option
                        key={attr.id}
                        value={attr.id}
                        disabled={usedIds.includes(attr.id)}
                      >
                        {attr.label}
                      </option>
                    ))}
                  </select>
                  {currentAttr && (
                    <div
                      style={{
                        fontSize: 12,
                        color: TEXT_SECONDARY,
                        marginTop: 6,
                      }}
                    >
                      {currentAttr.description} &middot;{' '}
                      <span style={{ fontFamily: 'monospace' }}>
                        ej: {currentAttr.examples.slice(0, 3).join(', ')}
                      </span>
                    </div>
                  )}
                </div>
                {currentValue && (
                  <button
                    onClick={() => setAttrAtPosition(i, '')}
                    style={{
                      background: 'none',
                      border: 'none',
                      cursor: 'pointer',
                      fontSize: 18,
                      color: TEXT_MUTED,
                      padding: '0 4px',
                      lineHeight: 1,
                    }}
                    title="Quitar atributo"
                  >
                    &times;
                  </button>
                )}
              </div>
            );
          })}

          {/* Sequential ID - always at the end */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              padding: '14px 16px',
              borderRadius: 8,
              border: `1px dashed ${BORDER}`,
              background: tokens.neutralBase,
            }}
          >
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 500, fontSize: 14, color: TEXT_SECONDARY }}>
                ID Secuencial
              </div>
              <div
                style={{
                  fontFamily: 'monospace',
                  fontSize: 12,
                  color: TEXT_MUTED,
                  marginTop: 2,
                }}
              >
                ej: {padSequential(1, digits)}
              </div>
            </div>
            <span style={{ fontSize: 11, color: TEXT_MUTED, fontStyle: 'italic' }}>
              siempre al final
            </span>
          </div>
        </div>
      </div>
      </div>

      {/* Save button */}
      <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 8, marginBottom: 32 }}>
        <button
          style={{
            background: BRAND,
            color: tokens.surfaceMain,
            border: 'none',
            borderRadius: 6,
            padding: '10px 24px',
            fontSize: 14,
            fontWeight: 500,
            cursor: 'pointer',
          }}
        >
          Guardar cambios
        </button>
      </div>
      </>
      )}

      {activeTab === 'preview' && (
      <>
      {/* Example table card */}
      <div
        style={{
          border: `1px solid ${BORDER}`,
          borderRadius: 8,
          padding: 28,
          marginBottom: 20,
        }}
      >
        <div style={{ fontWeight: 600, fontSize: 14, color: BRAND, marginBottom: 4 }}>
          Documentos de ejemplo
        </div>
        <p style={{ fontSize: 13, color: TEXT_SECONDARY, margin: '0 0 20px' }}>
          Vista previa con 3 contratos de ejemplo usando la configuracion actual.
        </p>

        {selectedAttrs.length === 0 ? (
          <div
            style={{
              textAlign: 'center',
              padding: '32px 20px',
              color: TEXT_MUTED,
              fontSize: 13,
            }}
          >
            Configura al menos un atributo para ver los folios generados.
          </div>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table
              style={{
                width: '100%',
                borderCollapse: 'collapse',
                fontSize: 13,
              }}
            >
              <thead>
                <tr>
                  <th
                    style={{
                      textAlign: 'left',
                      padding: '10px 12px',
                      borderBottom: `2px solid ${BORDER}`,
                      fontSize: 11,
                      fontWeight: 600,
                      textTransform: 'uppercase',
                      letterSpacing: '0.05em',
                      color: TEXT_MUTED,
                    }}
                  >
                    #
                  </th>
                  <th
                    style={{
                      textAlign: 'left',
                      padding: '10px 12px',
                      borderBottom: `2px solid ${BORDER}`,
                      fontSize: 11,
                      fontWeight: 600,
                      textTransform: 'uppercase',
                      letterSpacing: '0.05em',
                      color: TEXT_MUTED,
                    }}
                  >
                    Documento
                  </th>
                  {selectedAttrObjects.map((attr) => (
                    <th
                      key={attr.id}
                      style={{
                        textAlign: 'left',
                        padding: '10px 12px',
                        borderBottom: `2px solid ${BORDER}`,
                        fontSize: 11,
                        fontWeight: 600,
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em',
                        color: TEXT_MUTED,
                      }}
                    >
                      {attr.label}
                    </th>
                  ))}
                  <th
                    style={{
                      textAlign: 'left',
                      padding: '10px 12px',
                      borderBottom: `2px solid ${BORDER}`,
                      fontSize: 11,
                      fontWeight: 600,
                      textTransform: 'uppercase',
                      letterSpacing: '0.05em',
                      color: TEXT_MUTED,
                    }}
                  >
                    Folio Generado
                  </th>
                </tr>
              </thead>
              <tbody>
                {SAMPLE_DOCUMENTS.map((doc, i) => {
                  const folio = buildFolio(
                    doc,
                    selectedAttrs,
                    separator,
                    digits,
                    dateFormat,
                    i + 1,
                  );
                  return (
                    <tr key={i}>
                      <td
                        style={{
                          padding: '12px',
                          borderBottom: `1px solid ${BRAND_LIGHT}`,
                          color: TEXT_SECONDARY,
                        }}
                      >
                        {i + 1}
                      </td>
                      <td
                        style={{
                          padding: '12px',
                          borderBottom: `1px solid ${BRAND_LIGHT}`,
                          color: TEXT_PRIMARY,
                          maxWidth: 220,
                        }}
                      >
                        {doc.nombre}
                      </td>
                      {selectedAttrs.map((attrId) => (
                        <td
                          key={attrId}
                          style={{
                            padding: '12px',
                            borderBottom: `1px solid ${BRAND_LIGHT}`,
                            fontFamily: 'monospace',
                            fontSize: 12,
                            color: TEXT_SECONDARY,
                          }}
                        >
                          {attrId === 'fecha'
                            ? doc.fecha[dateFormat]
                            : (doc[attrId as keyof typeof doc] as string)}
                        </td>
                      ))}
                      <td
                        style={{
                          padding: '12px',
                          borderBottom: `1px solid ${BRAND_LIGHT}`,
                          fontFamily: 'monospace',
                          fontWeight: 600,
                          color: BRAND,
                          fontSize: 12,
                          letterSpacing: '0.01em',
                        }}
                      >
                        {folio}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
      </>
      )}
    </div>
  );
}

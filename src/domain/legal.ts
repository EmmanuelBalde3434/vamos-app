import { TERMS_VERSION } from "./access";

export const legalDocuments = {
  terminos: {
    title: "Términos y condiciones de uso",
    shortTitle: "Términos y condiciones",
    version: TERMS_VERSION,
    summary: "Condiciones para explorar ¿Vamos? y entender las reglas previstas para compartir un plan.",
    sections: [
      { id: "acceso", title: "Acceso anticipado", paragraphs: [
        "¿Vamos? es un proyecto mexicano de compañía para planes presenciales y en línea. El acceso está reservado a personas de 18 años o más. Al ingresar, declaras tu mayoría de edad y aceptas esta versión de los términos de acceso anticipado.",
        "La declaración de edad es una condición de acceso anticipado. Antes de habilitar reservaciones, conversaciones privadas u oferta de servicios reales, se prevé una verificación de identidad de ambas partes.",
      ] },
      { id: "companias", title: "Compañía y acuerdos", paragraphs: [
        "Los planes son de compañía exclusivamente no sexual. Los encuentros presenciales se plantean en lugares públicos y requieren acuerdos claros sobre actividad, lugar, horario y límites.",
        "Cada persona decide si acepta o rechaza una propuesta. El consentimiento puede retirarse en cualquier momento. Consulta las normas de comunidad para conocer las conductas prohibidas.",
      ] },
      { id: "reservaciones", title: "Reservaciones, tarifas y cancelaciones", paragraphs: [
        "Los perfiles, servicios y horarios son ficticios. Las solicitudes y los mensajes se guardan en este navegador. No hay cobros, mensajes a terceros ni encuentros reales.",
        "El ejemplo de precio separa el servicio, los gastos acordados y la comisión. La comisión ilustrativa se calcula sobre el servicio. Los posibles gastos adicionales tendrían que acordarse antes de confirmar una reservación real.",
        "Puedes cancelar una solicitud local. Las reglas comerciales de cancelación, reembolso, cargos y plazos se definirán antes de habilitar reservaciones reales.",
      ] },
      { id: "versiones", title: "Cambios de versión", paragraphs: [
        "La confirmación se guarda con la versión de estos términos y la fecha de aceptación. Si una nueva versión requiere aceptación, podrás revisarla antes de continuar.",
      ] },
    ],
  },
  privacidad: {
    title: "Aviso de privacidad",
    shortTitle: "Aviso de privacidad",
    version: "demo-1.2",
    summary: "Qué información guarda esta versión, para qué se utiliza y cómo puedes borrarla de tu dispositivo.",
    sections: [
      { id: "datos-locales", title: "Qué se guarda", paragraphs: [
        "Al continuar se guarda una cookie del propio sitio con tres datos: tu declaración de mayoría de edad, la versión de los términos que aceptaste y la fecha de aceptación. La cookie caduca a los 180 días.",
        "Los favoritos, mensajes, reservaciones, bloqueos, reportes y solicitudes de fotos se conservan en el almacenamiento de este navegador. Usa únicamente datos ficticios.",
      ] },
      { id: "finalidad", title: "Finalidad y uso", paragraphs: [
        "La pestaña conserva la modalidad elegida. Los cambios hechos en Mi cuenta se descartan al recargar o cerrar sesión. No guardamos contraseñas ni enviamos correos.",
        "Si eliges Guardar y salir durante el registro de acompañante, este navegador guarda el paso, los datos del perfil de ejemplo, servicios, tarifas, horarios y privacidad. No incluye correo, contraseña ni imágenes. Cualquier persona que use este navegador puede retomar el borrador.",
        "La cookie permite recordar tu aceptación y solicitarla de nuevo si cambia la versión de los términos. El almacenamiento local conserva el historial de actividad en este dispositivo.",
        "Esta fase prescinde de fechas de nacimiento, documentos oficiales y biometría. La aceptación de los términos se limita al uso de esta versión. La versión actual carece de funciones publicitarias, verificación biométrica y pagos.",
      ] },
      { id: "fotos", title: "Fotografías y conversaciones", paragraphs: [
        "Las fotografías públicas de perfiles representan personas ficticias. Los perfiles protegidos y privados se muestran con un sustituto. La aceptación de una solicitud de acceso es un ejemplo.",
        "Evita incluir nombres completos, direcciones, teléfonos, contraseñas, identificaciones o información sensible en los mensajes.",
      ] },
      { id: "control", title: "Cómo borrar la información local", paragraphs: [
        "Puedes descartar el borrador desde Registro. También se elimina cuando terminas de configurar el perfil que retomaste.",
        "Puedes eliminar las cookies y los datos de este sitio en la configuración de tu navegador. El siguiente acceso solicitará nuevamente tu confirmación.",
        "Antes del lanzamiento, el aviso definitivo deberá identificar a la entidad responsable, detallar los tratamientos y establecer canales para ejercer los derechos aplicables.",
      ] },
    ],
  },
  "normas-de-comunidad": {
    title: "Normas de comunidad",
    shortTitle: "Normas de comunidad",
    version: "demo-1.1",
    summary: "Acuerdos básicos para convivir con respeto, proteger la privacidad y reportar conductas inapropiadas.",
    sections: [
      { id: "consentimiento", title: "Respeto, consentimiento y libertad de decisión", paragraphs: [
        "Haz planes con personas adultas. Acuerda la actividad, el horario, el precio y los límites antes de continuar. Respeta cualquier rechazo, cambio de opinión o solicitud de terminar el encuentro.",
        "Para actividades presenciales, elige un lugar público que ambas partes conozcan y acepten. Mantén la comunicación en el canal previsto por la plataforma.",
      ] },
      { id: "conducta", title: "Conductas prohibidas", paragraphs: [
        "Quedan prohibidos los servicios sexuales, el contacto con menores, la trata, la explotación, la coerción, el acoso, la discriminación, las amenazas, el fraude y la suplantación.",
        "Respeta la privacidad de las demás personas. Está prohibido publicar sus datos, difundir imágenes privadas sin permiso o insistir para obtener fotos o información personal.",
      ] },
      { id: "reportes", title: "Bloqueos, reportes y valoraciones", paragraphs: [
        "Usa el bloqueo y el reporte para detener una interacción y dejar constancia de una conducta. Los reportes se guardan solo en este navegador.",
        "Las valoraciones ilustrativas se centran en puntualidad, comunicación, respeto y cumplimiento de acuerdos. La futura moderación deberá disponer de reglas y canales de atención antes del lanzamiento.",
      ] },
    ],
  },
} as const;

export type LegalSlug = keyof typeof legalDocuments;
export const legalSlugs = Object.keys(legalDocuments) as LegalSlug[];

export function isLegalSlug(value: string): value is LegalSlug {
  return Object.hasOwn(legalDocuments, value);
}

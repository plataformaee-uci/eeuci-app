// Catálogo de especialidades y clases de EE-UCI.
// driveId = ID del video en Google Drive (para reproducir en la app).

export type Clase = {
  titulo: string;
  driveId?: string;
};

export type Especialidad = {
  slug: string;
  nombre: string;
  resumen: string;
  clases: Clase[];
};

export const especialidades: Especialidad[] = [
  {
    slug: "cardiologia",
    nombre: "Cardiología",
    resumen:
      "Electrofisiología, monitorización y soporte hemodinámico del paciente crítico.",
    clases: [
      {
        titulo: "Electrocardiograma de la célula al monitor",
        driveId: "11KuHFyNlsC6kmyEm2m5ZIDSxcOG-HSJZ",
      },
      {
        titulo: "Uso de vasopresores en la UCI",
        driveId: "1wgSCJk_cHN4fnEMxT6SP1mzVO224N9yw",
      },
      {
        titulo: "Arritmias letales",
        driveId: "1gdf-cYRGyFS-aBwis-9obUWB1PaIUA36",
      },
      {
        titulo: "Código MEGA",
        driveId: "1-iUrMJourf1rvQrGAcNcOMMVrD2Hahwc",
      },
      {
        titulo: "Arritmias inestables",
        driveId: "1KiTgOVFA3-7QU9u-FY51ezd1SMXXXgjO",
      },
    ],
  },
  {
    slug: "neumologia",
    nombre: "Neumología",
    resumen:
      "Ventilación mecánica, vía aérea y manejo respiratorio en cuidados intensivos.",
    clases: [
      {
        titulo: "Parámetros básicos de ventilación",
        driveId: "16cqZJ5QvjN3Oe5WE_rr5X2UxX6BjAoWD",
      },
      {
        titulo: "Manejo de traqueostomía",
        driveId: "1qObDRKD6LMdbIT93BNt1MeZqMmCEAf1n",
      },
      {
        titulo: "Uso del sello de agua",
        driveId: "18vczek23b6w8oFg_LmWlo-PoTTlX9sHJ",
      },
      {
        titulo: "Caso clínico: SDRA",
        driveId: "1AMpQ4-WRwRwtLLvxxYmkLECd_ugm0aUe",
      },
      {
        titulo: "Gasometría arterial: tres primeros pasos",
        driveId: "1e9oL11hNt4v0g5ZKRkSMsSBECO7DzEV-",
      },
      {
        titulo: "Oxigenoterapia",
        driveId: "1bt_WKm3G2zJK6oVBgC6H40yaX2Wkh7gy",
      },
    ],
  },
  {
    slug: "neurologia",
    nombre: "Neurología",
    resumen:
      "Valoración neurológica, fisiología del SNC y atención del paciente neurocrítico.",
    clases: [
      {
        titulo: "Neuroanatomía y valoración neurológica",
        driveId: "1i5I2NlU3_CdMxZPfvbcdIId8xJwnnMmN",
      },
      {
        titulo: "Fisiología del sistema nervioso central",
        driveId: "1qN1nXqJZDEkud6Xi9uzG6s1y80exQtV9",
      },
      {
        titulo: "Patologías del sistema nervioso central (Parte 1)",
        driveId: "1skmgpij7bgZ8rwxa_wMugvqA6YCE2URZ",
      },
      {
        titulo: "Patologías del sistema nervioso central (Parte 2)",
        driveId: "1qnBya7Tm0uPlYwx-iDeCOM4s9V0by-5-",
      },
      {
        titulo: "Traumatismo craneoencefálico",
        driveId: "1bywltOFYxTGhNKv0KtdzeglrZL0qi-Z0",
      },
      {
        titulo: "Paciente neurocrítico",
        driveId: "1nzwXq_QFOWilqHMrwjcdjHmD5XREPYXX",
      },
      {
        titulo: "Sedoanalgesia",
        driveId: "1jzwH6LOs8uLHlnube6JX8GF7WwJuN6fV",
      },
    ],
  },
  {
    slug: "nefrologia",
    nombre: "Nefrología",
    resumen:
      "Equilibrio ácido-base y manejo renal del paciente en estado crítico.",
    clases: [
      {
        titulo: "Regulación ácido-base",
        driveId: "1h6y1NJQpgDv7wbfJXwtv-6IBw5YRIW54",
      },
      {
        titulo: "Equilibrio ácido-base",
        driveId: "1JDvWhoWrk_DNgN96edbu38SNfG4WY_KM",
      },
      {
        titulo: "Aspectos generales en TRRC",
        driveId: "1MQqIh5pqpmx9OXoiF1x7mOKfHvRUMDk6",
      },
      {
        titulo: "Disnatremias en la UCI",
        driveId: "1Ed9OARLaFot8ujr8Uaq5sMrgxqhgLw4c",
      },
      {
        titulo: "Cristaloides y albúmina en el paciente crítico",
        driveId: "1_S0aJ9vQf2dMF0RXR0Pco1gEuy476yyg",
      },
      {
        titulo: "Uso y manejo de electrolitos",
        driveId: "1ghYMQyslfT7p1K_3oPsFa-3bKqFbASlL",
      },
    ],
  },
  {
    slug: "quemados",
    nombre: "Quemados",
    resumen:
      "Atención integral del paciente quemado: reanimación, hemodinamia y referencia.",
    clases: [
      {
        titulo: "Atención inicial del paciente quemado",
        driveId: "1gq9UYBh0rthQ2fLty5SaUG8qK5HX-9sr",
      },
      {
        titulo: "Monitoreo hemodinámico en el paciente quemado (Parte 1)",
        driveId: "1AHixm_3gGK0qYAIYGPHi3EIToJRgyjnW",
      },
      {
        titulo: "Monitoreo hemodinámico en el paciente quemado (Parte 2)",
        driveId: "1lnKgOmkNcTKxP4qpIwFVbqdZMuUj3AHZ",
      },
      {
        titulo: "Shock en el paciente quemado",
        driveId: "1ZfbbjPYtOsTfe4D0HtTdUtgrVs6Ch-VR",
      },
      {
        titulo: "Uso de albúmina en el paciente quemado",
        driveId: "1Jm1Ha0Ro5Hh-MpW897FboBURIj5VFP3B",
      },
      {
        titulo: "Criterios de referencia para el paciente quemado",
        driveId: "1wFSJm2t-ChS26BOZ_cIfIPlfbP_l2fJ1",
      },
      {
        titulo: "Paciente quemado pediátrico",
        driveId: "1Oob5pTfBsrdFU5scqSiRZpmDOrPC-ldz",
      },
      {
        titulo: "Score Organ Failure Assessment",
        driveId: "1Rh4Sk12rn1H0f6Z-avpvicadW_DqH7Wp",
      },
      {
        titulo: "Quemaduras eléctricas",
        driveId: "1BdKGKsJ7Dj4T08KD-KPf-4AAsF_2lErQ",
      },
    ],
  },
  {
    slug: "miscelaneos",
    nombre: "Misceláneos",
    resumen:
      "Fundamentos transversales del cuidado crítico: accesos, trauma y valoración.",
    clases: [
      {
        titulo: "Accesos vasculares en la UCI",
        driveId: "1_JTspmkWxhTMYm-Oz1IJIntf8m3Vtpo9",
      },
      {
        titulo: "Primeros auxilios",
        driveId: "1A4dcxhPki1F2OgC78-aiJh-Hwq-LMrmr",
      },
      {
        titulo: "Manejo seguro de electrolitos",
        driveId: "1k_10mQ1HtR642CRgxCtEDkoCOtz5Qx2_",
      },
      {
        titulo: "Valoración primaria y secundaria",
        driveId: "1rosq_cYLeQ0v7kPWItjpBr2MSfIrPl2w",
      },
      {
        titulo: "Generalidades del trauma",
        driveId: "17SPKtyKm9kbKYcI8XrzhNSpKO9EBY029",
      },
      {
        titulo: "Síndrome de respuesta inflamatoria en el paciente crítico",
        driveId: "1XQErgR0dhuccxs-nTrw_wBzCDghTEp9G",
      },
      {
        titulo: "Metodología PES",
        driveId: "14Ho7ZMS8dLAAEMUm4_K4Mt_g6x0ok9ss",
      },
      {
        titulo: "Terapia transfusional en la UCI",
        driveId: "1PjO-XC9mz3R4z7Kc_VqzvmBKRWjaXOSi",
      },
      {
        titulo: "Nutrición en la UCI",
        driveId: "1L2Qqu2cB37gDI29Uzblb8o4DdLBFr1bN",
      },
    ],
  },
  {
    slug: "talleres",
    nombre: "Talleres",
    resumen:
      "Prácticas guiadas paso a paso sobre procedimientos clave en la UCI.",
    clases: [
      {
        titulo: "Uso y manejo de la línea arterial (Parte 1)",
        driveId: "1Q3uPF4zJAprwf9Sce1lNfjCDSZOFDXIc",
      },
      {
        titulo: "Uso y manejo de la línea arterial (Parte 2)",
        driveId: "1gA-wIV9jkyMTnhrAhNznjFGIFuGnIyjp",
      },
      {
        titulo: "Soporte Cardiovascular Avanzado Pediátrico (Parte 1)",
        driveId: "1RXMjtDBPUJ6nw6lLzm83A5b0ZW95Ji57",
      },
      {
        titulo: "Soporte Cardiovascular Avanzado Pediátrico (Parte 2)",
        driveId: "1BA_MP09otc3FqqJmUF31aAlxyyuRPtkw",
      },
      {
        titulo: "Taxonomía de la ventilación mecánica (Parte 1)",
        driveId: "1AIp_7MiNlsI2xfkmjXQIEIoWD2udMYy4",
      },
      {
        titulo: "Taxonomía de la ventilación mecánica (Parte 2)",
        driveId: "1w-UUMmUyX2I86eOSaSU4v_W_m2vAkfji",
      },
    ],
  },
];

export function getEspecialidad(slug: string): Especialidad | undefined {
  return especialidades.find((e) => e.slug === slug);
}

// Referencias propias (PG-###). Los usos compartidos se validan por sistema.
// Los identificadores de sección son enlaces públicos, incluidos los dos «panel-japons».
export type SistemaAccesorios = {
  id: string
  nombre: string
  propios: string[]
  compartidos: string[]
}

export const sistemasAccesorios: SistemaAccesorios[] = [
  {
    id: "enrollable", nombre: "Enrollable",
    propios: ["PG-001", "PG-002", "PG-003", "PG-004", "PG-005", "PG-006", "PG-007", "PG-008", "PG-009", "PG-010", "PG-011", "PG-012", "PG-013", "PG-014", "PG-015", "PG-016", "PG-017", "PG-018", "PG-019", "PG-020", "PG-021", "PG-022", "PG-023", "PG-024", "PG-025", "PG-026", "PG-027", "PG-028", "PG-029", "PG-030", "PG-031", "PG-032", "PG-033", "PG-034", "PG-035", "PG-036", "PG-037", "PG-038", "PG-039", "PG-040", "PG-041", "PG-042", "PG-043", "PG-044", "PG-045", "PG-046", "PG-047", "PG-048", "PG-049", "PG-050", "PG-051", "PG-052", "PG-053", "PG-054", "PG-055", "PG-056", "PG-057", "PG-058", "PG-059", "PG-060", "PG-061", "PG-062", "PG-063", "PG-064", "PG-065", "PG-066", "PG-067", "PG-068", "PG-069", "PG-070", "PG-071", "PG-072", "PG-073"],
    compartidos: [],
  },
  {
    id: "sheer-elegance", nombre: "Sheer Elegance",
    propios: ["PG-074", "PG-075", "PG-076", "PG-077", "PG-078", "PG-079"],
    compartidos: ["PG-012", "PG-014", "PG-015", "PG-016", "PG-020", "PG-021", "PG-022", "PG-023", "PG-024", "PG-025", "PG-029", "PG-030", "PG-032", "PG-033", "PG-035", "PG-043", "PG-045", "PG-046", "PG-047", "PG-048", "PG-055", "PG-058", "PG-059", "PG-060", "PG-062", "PG-063", "PG-064", "PG-065", "PG-067", "PG-073"],
  },
  {
    id: "panel-japons", nombre: "Panel japonés",
    propios: ["PG-080", "PG-081", "PG-082", "PG-083", "PG-084", "PG-085", "PG-086", "PG-087", "PG-088", "PG-089", "PG-090", "PG-091", "PG-092", "PG-093", "PG-094", "PG-095", "PG-096", "PG-097", "PG-098", "PG-099", "PG-100", "PG-101", "PG-102", "PG-103", "PG-104", "PG-105", "PG-106", "PG-107", "PG-108", "PG-109", "PG-110", "PG-111", "PG-112", "PG-113", "PG-114"],
    compartidos: ["PG-003", "PG-005", "PG-054", "PG-055", "PG-070"],
  },
  {
    id: "panel-japons-renovado", nombre: "Panel japonés renovado",
    propios: ["PG-115", "PG-116", "PG-117", "PG-118", "PG-119", "PG-120", "PG-121", "PG-122", "PG-123", "PG-124", "PG-125", "PG-126"],
    compartidos: ["PG-102"],
  },
  {
    id: "vertical", nombre: "Vertical",
    propios: ["PG-127", "PG-128", "PG-129", "PG-130", "PG-131", "PG-132", "PG-133", "PG-134", "PG-135", "PG-136", "PG-137", "PG-138", "PG-139", "PG-140", "PG-141", "PG-142", "PG-143"],
    compartidos: ["PG-012"],
  },
  {
    id: "vertical-premium", nombre: "Vertical Premium",
    propios: ["PG-144"],
    compartidos: ["PG-140", "PG-142"],
  },
  {
    id: "hanna", nombre: "Hanna",
    propios: ["PG-145", "PG-146", "PG-147", "PG-148", "PG-149", "PG-150", "PG-151", "PG-152", "PG-153", "PG-154", "PG-155", "PG-156", "PG-157", "PG-158", "PG-159"],
    compartidos: ["PG-012", "PG-144"],
  },
  {
    id: "romana", nombre: "Romana",
    propios: ["PG-160", "PG-161", "PG-162", "PG-163", "PG-164", "PG-165", "PG-166", "PG-167", "PG-168", "PG-169", "PG-170", "PG-171", "PG-172", "PG-173", "PG-174", "PG-175", "PG-176", "PG-177", "PG-178", "PG-179", "PG-180", "PG-181", "PG-182", "PG-183", "PG-184", "PG-185", "PG-186", "PG-187", "PG-188", "PG-189", "PG-190", "PG-191", "PG-192", "PG-193"],
    compartidos: ["PG-003", "PG-070"],
  },
  {
    id: "rieles", nombre: "Rieles",
    propios: ["PG-194", "PG-195", "PG-196", "PG-197", "PG-198", "PG-199", "PG-200", "PG-201", "PG-202", "PG-203", "PG-204", "PG-205", "PG-206", "PG-207", "PG-208", "PG-209", "PG-210", "PG-211", "PG-212", "PG-213", "PG-214", "PG-215", "PG-216", "PG-217", "PG-218", "PG-219", "PG-220"],
    compartidos: ["PG-088", "PG-090", "PG-094", "PG-095"],
  },
  {
    id: "riel-luxury", nombre: "Riel Luxury",
    propios: ["PG-221", "PG-222", "PG-223", "PG-224", "PG-225", "PG-226", "PG-227", "PG-228", "PG-229", "PG-230"],
    compartidos: ["PG-207"],
  },
  {
    id: "flexiriel", nombre: "Flexiriel",
    propios: ["PG-231", "PG-232", "PG-233", "PG-234", "PG-235", "PG-236", "PG-237", "PG-238", "PG-239"],
    compartidos: [],
  },
  {
    id: "macromadera", nombre: "Macromadera",
    propios: ["PG-240", "PG-241", "PG-242", "PG-243", "PG-244", "PG-245", "PG-246", "PG-247", "PG-248", "PG-249", "PG-250", "PG-251", "PG-252", "PG-253", "PG-254", "PG-255", "PG-256", "PG-257", "PG-258", "PG-259"],
    compartidos: [],
  },
]

export const totalSistemas = sistemasAccesorios.length
export const totalAccesorios = sistemasAccesorios.reduce((n, s) => n + s.propios.length, 0)

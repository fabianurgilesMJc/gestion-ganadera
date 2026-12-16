export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "17.1"
  }
  public: {
    Tables: {
      animales: {
        Row: {
          codigo: string
          created_at: string
          estado: string
          fecha_nacimiento: string | null
          id: string
          madre_id: string | null
          nombre: string | null
          numero_arete: string | null
          observaciones: string | null
          padre_id: string | null
          raza: string | null
          sexo: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          codigo: string
          created_at?: string
          estado?: string
          fecha_nacimiento?: string | null
          id?: string
          madre_id?: string | null
          nombre?: string | null
          numero_arete?: string | null
          observaciones?: string | null
          padre_id?: string | null
          raza?: string | null
          sexo: string
          updated_at?: string
        }
        Update: {
          codigo?: string
          created_at?: string
          estado?: string
          fecha_nacimiento?: string | null
          id?: string
          madre_id?: string | null
          nombre?: string | null
          numero_arete?: string | null
          observaciones?: string | null
          padre_id?: string | null
          raza?: string | null
          sexo?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "animales_madre_id_fkey"
            columns: ["madre_id"]
            isOneToOne: false
            referencedRelation: "animales"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "animales_padre_id_fkey"
            columns: ["padre_id"]
            isOneToOne: false
            referencedRelation: "animales"
            referencedColumns: ["id"]
          },
        ]
      }
      archivos: {
        Row: {
          animal_id: string
          created_at: string
          created_by: string | null
          descripcion: string | null
          es_principal: boolean
          id: string
          mime_type: string | null
          nombre: string
          ruta_storage: string
          tamano_bytes: number | null
          tipo_archivo: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          animal_id: string
          created_at?: string
          created_by?: string | null
          descripcion?: string | null
          es_principal?: boolean
          id?: string
          mime_type?: string | null
          nombre: string
          ruta_storage: string
          tamano_bytes?: number | null
          tipo_archivo: string
          updated_at?: string
        }
        Update: {
          animal_id?: string
          created_at?: string
          created_by?: string | null
          descripcion?: string | null
          es_principal?: boolean
          id?: string
          mime_type?: string | null
          nombre?: string
          ruta_storage?: string
          tamano_bytes?: number | null
          tipo_archivo?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "archivos_animal_id_fkey"
            columns: ["animal_id"]
            isOneToOne: false
            referencedRelation: "animales"
            referencedColumns: ["id"]
          },
        ]
      }
      clientes: {
        Row: {
          activo: boolean
          apellidos: string
          correo: string | null
          created_at: string
          direccion: string | null
          id: string
          identificacion: string | null
          nombres: string
          telefono: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          activo?: boolean
          apellidos: string
          correo?: string | null
          created_at?: string
          direccion?: string | null
          id?: string
          identificacion?: string | null
          nombres: string
          telefono?: string | null
          updated_at?: string
        }
        Update: {
          activo?: boolean
          apellidos?: string
          correo?: string | null
          created_at?: string
          direccion?: string | null
          id?: string
          identificacion?: string | null
          nombres?: string
          telefono?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      eventos: {
        Row: {
          animal_id: string
          created_at: string
          created_by: string | null
          descripcion: string
          fecha: string
          id: string
          tipo_evento: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          animal_id: string
          created_at?: string
          created_by?: string | null
          descripcion: string
          fecha?: string
          id?: string
          tipo_evento: string
          updated_at?: string
        }
        Update: {
          animal_id?: string
          created_at?: string
          created_by?: string | null
          descripcion?: string
          fecha?: string
          id?: string
          tipo_evento?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "eventos_animal_id_fkey"
            columns: ["animal_id"]
            isOneToOne: false
            referencedRelation: "animales"
            referencedColumns: ["id"]
          },
        ]
      }
      historial_propiedad: {
        Row: {
          animal_id: string
          cliente_id: string
          created_at: string
          fecha_fin: string | null
          fecha_inicio: string
          id: string
          motivo: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          animal_id: string
          cliente_id: string
          created_at?: string
          fecha_fin?: string | null
          fecha_inicio?: string
          id?: string
          motivo?: string | null
          updated_at?: string
        }
        Update: {
          animal_id?: string
          cliente_id?: string
          created_at?: string
          fecha_fin?: string | null
          fecha_inicio?: string
          id?: string
          motivo?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "historial_propiedad_animal_id_fkey"
            columns: ["animal_id"]
            isOneToOne: false
            referencedRelation: "animales"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "historial_propiedad_cliente_id_fkey"
            columns: ["cliente_id"]
            isOneToOne: false
            referencedRelation: "clientes"
            referencedColumns: ["id"]
          },
        ]
      }
      perfiles: {
        Row: {
          activo: boolean
          cliente_id: string | null
          created_at: string
          id: string
          nombre: string
          rol: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          activo?: boolean
          cliente_id?: string | null
          created_at?: string
          id: string
          nombre: string
          rol?: string
          updated_at?: string
        }
        Update: {
          activo?: boolean
          cliente_id?: string | null
          created_at?: string
          id?: string
          nombre?: string
          rol?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "perfiles_cliente_id_fkey"
            columns: ["cliente_id"]
            isOneToOne: false
            referencedRelation: "clientes"
            referencedColumns: ["id"]
          },
        ]
      }
      pesos: {
        Row: {
          animal_id: string
          created_at: string
          created_by: string | null
          fecha: string
          id: string
          metodo_medicion: string
          observaciones: string | null
          peso_kg: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          animal_id: string
          created_at?: string
          created_by?: string | null
          fecha?: string
          id?: string
          metodo_medicion?: string
          observaciones?: string | null
          peso_kg: number
          updated_at?: string
        }
        Update: {
          animal_id?: string
          created_at?: string
          created_by?: string | null
          fecha?: string
          id?: string
          metodo_medicion?: string
          observaciones?: string | null
          peso_kg?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "pesos_animal_id_fkey"
            columns: ["animal_id"]
            isOneToOne: false
            referencedRelation: "animales"
            referencedColumns: ["id"]
          },
        ]
      }
      reproduccion: {
        Row: {
          animal_id: string
          created_at: string
          created_by: string | null
          detalles: NonNullable<Json>
          fecha: string
          fecha_estimada_parto: string | null
          id: string
          observaciones: string | null
          reproductor_externo: string | null
          reproductor_id: string | null
          resultado: string | null
          tipo_evento: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          animal_id: string
          created_at?: string
          created_by?: string | null
          detalles?: NonNullable<Json>
          fecha?: string
          fecha_estimada_parto?: string | null
          id?: string
          observaciones?: string | null
          reproductor_externo?: string | null
          reproductor_id?: string | null
          resultado?: string | null
          tipo_evento: string
          updated_at?: string
        }
        Update: {
          animal_id?: string
          created_at?: string
          created_by?: string | null
          detalles?: NonNullable<Json>
          fecha?: string
          fecha_estimada_parto?: string | null
          id?: string
          observaciones?: string | null
          reproductor_externo?: string | null
          reproductor_id?: string | null
          resultado?: string | null
          tipo_evento?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "reproduccion_animal_id_fkey"
            columns: ["animal_id"]
            isOneToOne: false
            referencedRelation: "animales"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "reproduccion_reproductor_id_fkey"
            columns: ["reproductor_id"]
            isOneToOne: false
            referencedRelation: "animales"
            referencedColumns: ["id"]
          },
        ]
      }
      salud: {
        Row: {
          animal_id: string
          created_at: string
          created_by: string | null
          diagnostico: string | null
          enfermedad: string | null
          estado: string
          fecha: string
          id: string
          observaciones: string | null
          sintomas: string | null
          updated_at: string
          veterinario: string | null
        }
        ComputedFields: never
        Insert: {
          animal_id: string
          created_at?: string
          created_by?: string | null
          diagnostico?: string | null
          enfermedad?: string | null
          estado?: string
          fecha?: string
          id?: string
          observaciones?: string | null
          sintomas?: string | null
          updated_at?: string
          veterinario?: string | null
        }
        Update: {
          animal_id?: string
          created_at?: string
          created_by?: string | null
          diagnostico?: string | null
          enfermedad?: string | null
          estado?: string
          fecha?: string
          id?: string
          observaciones?: string | null
          sintomas?: string | null
          updated_at?: string
          veterinario?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "salud_animal_id_fkey"
            columns: ["animal_id"]
            isOneToOne: false
            referencedRelation: "animales"
            referencedColumns: ["id"]
          },
        ]
      }
      tratamientos: {
        Row: {
          animal_id: string
          created_at: string
          created_by: string | null
          dosis: number | null
          estado: string
          fecha_fin: string | null
          fecha_fin_retiro_carne: string | null
          fecha_fin_retiro_leche: string | null
          fecha_inicio: string
          frecuencia: string | null
          id: string
          medicamento: string
          observaciones: string | null
          salud_id: string | null
          unidad_dosis: string | null
          updated_at: string
          via_administracion: string | null
        }
        ComputedFields: never
        Insert: {
          animal_id: string
          created_at?: string
          created_by?: string | null
          dosis?: number | null
          estado?: string
          fecha_fin?: string | null
          fecha_fin_retiro_carne?: string | null
          fecha_fin_retiro_leche?: string | null
          fecha_inicio?: string
          frecuencia?: string | null
          id?: string
          medicamento: string
          observaciones?: string | null
          salud_id?: string | null
          unidad_dosis?: string | null
          updated_at?: string
          via_administracion?: string | null
        }
        Update: {
          animal_id?: string
          created_at?: string
          created_by?: string | null
          dosis?: number | null
          estado?: string
          fecha_fin?: string | null
          fecha_fin_retiro_carne?: string | null
          fecha_fin_retiro_leche?: string | null
          fecha_inicio?: string
          frecuencia?: string | null
          id?: string
          medicamento?: string
          observaciones?: string | null
          salud_id?: string | null
          unidad_dosis?: string | null
          updated_at?: string
          via_administracion?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "fk_tratamiento_salud_animal"
            columns: ["salud_id", "animal_id"]
            isOneToOne: false
            referencedRelation: "salud"
            referencedColumns: ["id", "animal_id"]
          },
          {
            foreignKeyName: "tratamientos_animal_id_fkey"
            columns: ["animal_id"]
            isOneToOne: false
            referencedRelation: "animales"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tratamientos_salud_id_fkey"
            columns: ["salud_id"]
            isOneToOne: false
            referencedRelation: "salud"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const

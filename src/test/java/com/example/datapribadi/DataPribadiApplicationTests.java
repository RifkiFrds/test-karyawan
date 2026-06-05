package com.example.datapribadi;

import com.example.datapribadi.model.DataPribadi;
import com.example.datapribadi.repository.DataPribadiRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import java.time.LocalDate;

import static org.hamcrest.Matchers.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
class DataPribadiApplicationTests {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private DataPribadiRepository repository;

    @BeforeEach
    void setUp() {
        repository.deleteAll();
    }

    @Test
    void testCreateAndReadDataPribadi() throws Exception {
        String jsonPayload = """
                {
                    "nik": 3174010203040001,
                    "namaLengkap": "Lionel Messi",
                    "jenisKelamin": "Laki-laki",
                    "tanggalLahir": "1987-06-24",
                    "alamat": "Rosario, Argentina",
                    "negara": "Indonesia"
                }
                """;

        // POST Create
        mockMvc.perform(post("/api/data-pribadi")
                .contentType(MediaType.APPLICATION_JSON)
                .content(jsonPayload))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.nik", is(3174010203040001L)))
                .andExpect(jsonPath("$.namaLengkap", is("Lionel Messi")))
                .andExpect(jsonPath("$.umur", is(notNullValue())));

        // GET All
        mockMvc.perform(get("/api/data-pribadi"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(1)))
                .andExpect(jsonPath("$[0].nik", is(3174010203040001L)));

        // GET Single
        mockMvc.perform(get("/api/data-pribadi/3174010203040001"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.namaLengkap", is("Lionel Messi")));
    }

    @Test
    void testCreateDuplicateNikValidation() throws Exception {
        DataPribadi data = new DataPribadi(
                1234567890L,
                "Budi Santoso",
                "Laki-laki",
                LocalDate.of(1990, 1, 1),
                "Jakarta",
                "Indonesia"
        );
        repository.save(data);

        String jsonPayload = """
                {
                    "nik": 1234567890,
                    "namaLengkap": "Budi Karyawan",
                    "jenisKelamin": "Laki-laki",
                    "tanggalLahir": "1995-05-05",
                    "alamat": "Bandung",
                    "negara": "Indonesia"
                }
                """;

        mockMvc.perform(post("/api/data-pribadi")
                .contentType(MediaType.APPLICATION_JSON)
                .content(jsonPayload))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.nik", is("NIK sudah terdaftar dalam sistem")));
    }

    @Test
    void testCreateMandatoryFieldsValidation() throws Exception {
        String jsonPayload = """
                {
                    "nik": null,
                    "namaLengkap": "",
                    "jenisKelamin": "Laki-laki"
                }
                """;

        mockMvc.perform(post("/api/data-pribadi")
                .contentType(MediaType.APPLICATION_JSON)
                .content(jsonPayload))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.nik", notNullValue()))
                .andExpect(jsonPath("$.namaLengkap", notNullValue()));
    }

    @Test
    void testSearchDataPribadi() throws Exception {
        repository.save(new DataPribadi(3174010203040001L, "Lionel Messi", "Laki-laki", LocalDate.of(1987, 6, 24), "Rosario", "Indonesia"));
        repository.save(new DataPribadi(3174010203040002L, "Cristiano Ronaldo", "Laki-laki", LocalDate.of(1985, 2, 5), "Madeira", "Indonesia"));

        // Search by name partial
        mockMvc.perform(get("/api/data-pribadi?nama=messi"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(1)))
                .andExpect(jsonPath("$[0].namaLengkap", is("Lionel Messi")));

        // Search by NIK partial
        mockMvc.perform(get("/api/data-pribadi?nik=0002"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(1)))
                .andExpect(jsonPath("$[0].namaLengkap", is("Cristiano Ronaldo")));
    }

    @Test
    void testUpdateDataPribadi() throws Exception {
        repository.save(new DataPribadi(3174010203040001L, "Lionel Messi", "Laki-laki", LocalDate.of(1987, 6, 24), "Rosario", "Indonesia"));

        String jsonPayload = """
                {
                    "namaLengkap": "Lionel Messi Updated",
                    "jenisKelamin": "Laki-laki",
                    "tanggalLahir": "1987-06-24",
                    "alamat": "Paris, France",
                    "negara": "Singapura"
                }
                """;

        mockMvc.perform(put("/api/data-pribadi/3174010203040001")
                .contentType(MediaType.APPLICATION_JSON)
                .content(jsonPayload))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.namaLengkap", is("Lionel Messi Updated")))
                .andExpect(jsonPath("$.alamat", is("Paris, France")))
                .andExpect(jsonPath("$.negara", is("Singapura")));
    }

    @Test
    void testDeleteDataPribadi() throws Exception {
        repository.save(new DataPribadi(3174010203040001L, "Lionel Messi", "Laki-laki", LocalDate.of(1987, 6, 24), "Rosario", "Indonesia"));

        mockMvc.perform(delete("/api/data-pribadi/3174010203040001"))
                .andExpect(status().isNoContent());

        mockMvc.perform(get("/api/data-pribadi/3174010203040001"))
                .andExpect(status().isNotFound());
    }
}

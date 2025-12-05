package utez.edu.mx.backend.models;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import utez.edu.mx.backend.models.dto.DatosDTO;
import utez.edu.mx.backend.utils.APIResponse;

@Service
public class IMCService {

    public ResponseEntity<APIResponse> doIMC(DatosDTO dto) {

        double resultado = dto.getPeso() / (dto.getAltura() * 2);

        APIResponse body = new APIResponse(
                "Imc realizado exitosamente",
                resultado,
                HttpStatus.OK
        );

        return new ResponseEntity<>(body, HttpStatus.OK);
    }
}

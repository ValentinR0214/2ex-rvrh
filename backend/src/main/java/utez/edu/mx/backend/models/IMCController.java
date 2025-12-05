package utez.edu.mx.backend.models;

import lombok.AllArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import utez.edu.mx.backend.models.dto.DatosDTO;
import utez.edu.mx.backend.utils.APIResponse;

@RestController
@AllArgsConstructor
@RequestMapping("/api")
@CrossOrigin(origins = {"*"})
public class IMCController {

    private final IMCService imcService;

    @PostMapping("/imc")
    public ResponseEntity<APIResponse> doIMC(@RequestBody DatosDTO dto){
        return imcService.doIMC(dto);
    }
}

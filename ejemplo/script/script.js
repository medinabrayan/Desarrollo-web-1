
        // JavaScript: La Lógica
        const addBtn = document.getElementById('addBtn');
        const noteInput = document.getElementById('noteText');
        const board = document.getElementById('board');

        function createNote() {
            const text = noteInput.value;

            // Validación simple
            if (text.trim() === "") {
                alert("¡Escribe algo primero!");
                return;
            }

            // 1. Crear el elemento div
            const newNote = document.createElement('div');
            
            // 2. Agregar la clase para los estilos CSS
            newNote.classList.add('note');
            
            // 3. Insertar el texto del usuario
            newNote.innerText = text;

            // 4. (Opcional) Borrar la nota al hacer doble clic
            newNote.addEventListener('dblclick', function() {
                board.removeChild(newNote);
            });

            // 5. Añadir la nota al tablero (DOM)
            board.appendChild(newNote);

            // 6. Limpiar el input
            noteInput.value = "";
            noteInput.focus();
        }

        // Evento de clic
        addBtn.addEventListener('click', createNote);

        // Evento de tecla Enter
        noteInput.addEventListener('keypress', function (e) {
            if (e.key === 'Enter') {
                createNote();
            }
        });
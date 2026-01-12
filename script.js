const imageUrlInput = document.getElementById('imageUrl');
const addImageBtn = document.getElementById('addImageBtn');
const deleteImageBtn = document.getElementById('deleteImageBtn');
const gallery = document.getElementById('gallery');

let selectedImage = null;

// Agregar imagen
addImageBtn.addEventListener('click', addImage);

imageUrlInput.addEventListener('keydown', function (event) {
    if (event.key === 'Enter') {
        addImage();
    }
});

function addImage() {
    const imageUrl = imageUrlInput.value.trim();

    if (imageUrl === '') {
        alert('Por favor ingresa una URL válida');
        return;
    }

    const img = document.createElement('img');
    img.src = imageUrl;

    img.addEventListener('click', function () {
        selectImage(img);
    });

    gallery.appendChild(img);
    imageUrlInput.value = '';
}

// Seleccionar imagen
function selectImage(img) {
    if (selectedImage) {
        selectedImage.classList.remove('selected');
    }
    selectedImage = img;
    selectedImage.classList.add('selected');
}

// Eliminar imagen seleccionada
deleteImageBtn.addEventListener('click', function () {
    if (!selectedImage) {
        alert('No hay ninguna imagen seleccionada');
        return;
    }
    gallery.removeChild(selectedImage);
    selectedImage = null;
});

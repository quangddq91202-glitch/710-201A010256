document.getElementById('registrationForm').addEventListener('submit', function(e) {
    // 1. Ngăn chặn hành vi load lại trang mặc định
    e.preventDefault();

    // Lấy giá trị từ các trường
    const name = document.getElementById('fullName').value.trim();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    const terms = document.getElementById('terms').checked;

    let isValid = true;

    // 2. Validate Email (Sử dụng Regex)
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showError('emailError', 'Email không đúng định dạng!');
        isValid = false;
    } else {
        showError('emailError', '');
    }

    // 3. Validate Password (Ít nhất 8 ký tự, 1 hoa, 1 thường, 1 số)
    const passRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
    if (!passRegex.test(password)) {
        showError('passwordError', 'Mật khẩu cần ít nhất 8 ký tự, có chữ hoa, thường và số!');
        isValid = false;
    } else {
        showError('passwordError', '');
    }

    // 4. Xử lý khi valid thành công
    if (isValid) {
        // Tạo đối tượng user (Không lưu password trực tiếp nếu là app thật)
        const userData = {
            name: name,
            email: email,
            timestamp: new Date().toISOString()
        };

        // Lưu vào LocalStorage
        localStorage.setItem('registeredUser', JSON.stringify(userData));

        // Hiển thị thông báo thành công
        document.getElementById('successMsg').style.display = 'block';
        
        // Reset form sau 2 giây
        setTimeout(() => {
            this.reset();
            document.getElementById('successMsg').style.display = 'none';
        }, 3000);
    }
});

function showError(id, message) {
    document.getElementById(id).textContent = message;
}

if (isValid) {
    const userData = {
        name: name,
        email: email,
        timestamp: new Date().toLocaleDateString()
    };
    localStorage.setItem('registeredUser', JSON.stringify(userData));
    document.getElementById('successMsg').style.display = 'block'; 
    setTimeout(() => {
        window.location.href = 'dashboard.html';
    }, 1500);
}
const form = document.getElementById('registrationForm');

form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const pass = document.getElementById('pass').value;
    
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    const isPass = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/.test(pass);

    document.getElementById('eError').innerText = isEmail ? "" : "Email không hợp lệ";
    document.getElementById('pError').innerText = isPass ? "" : "Mật khẩu cần ít nhất 8 ký tự (Hoa, thường, số)";

    if (isEmail && isPass) {

        const user = { name, email, date: new Date().toISOString() };
        
        localStorage.setItem('currentUser', JSON.stringify(user));
        
        alert("Đăng ký thành công! Dữ liệu đã được lưu an toàn.");
        form.reset();
    }
});
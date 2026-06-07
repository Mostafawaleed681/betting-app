export const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const isValidPassword = (password) => {
  return password && password.length >= 6;
};

export const isValidUsername = (username) => {
  const usernameRegex = /^[a-zA-Z0-9_]{3,20}$/;
  return usernameRegex.test(username);
};

export const isValidPhone = (phone) => {
  const phoneRegex = /^[0-9]{10,15}$/;
  return phoneRegex.test(phone.replace(/[-\s]/g, ''));
};

export const isValidAmount = (amount) => {
  const numAmount = parseFloat(amount);
  return numAmount > 0 && !isNaN(numAmount);
};

export const isValidBet = (bet) => {
  return (
    bet.amount > 0 &&
    bet.odds > 0 &&
    bet.eventId &&
    bet.selectedOption
  );
};

export const isValidCardNumber = (cardNumber) => {
  const sanitized = cardNumber.replace(/\D/g, '');
  if (sanitized.length !== 16) return false;

  let sum = 0;
  let isEven = false;

  for (let i = sanitized.length - 1; i >= 0; i--) {
    let digit = parseInt(sanitized[i], 10);

    if (isEven) {
      digit *= 2;
      if (digit > 9) {
        digit -= 9;
      }
    }

    sum += digit;
    isEven = !isEven;
  }

  return sum % 10 === 0;
};

export const isValidCVV = (cvv) => {
  const cvvRegex = /^[0-9]{3,4}$/;
  return cvvRegex.test(cvv);
};

export const isValidExpiryDate = (expiryDate) => {
  const [month, year] = expiryDate.split('/');
  const currentDate = new Date();
  const currentYear = currentDate.getFullYear() % 100;
  const currentMonth = currentDate.getMonth() + 1;

  const expiryMonth = parseInt(month);
  const expiryYear = parseInt(year);

  if (expiryYear < currentYear) return false;
  if (expiryYear === currentYear && expiryMonth < currentMonth) return false;
  if (expiryMonth < 1 || expiryMonth > 12) return false;

  return true;
};

export const validateLoginForm = (email, password) => {
  const errors = {};

  if (!email) {
    errors.email = 'البريد الإلكتروني مطلوب';
  } else if (!isValidEmail(email)) {
    errors.email = 'البريد الإلكتروني غير صحيح';
  }

  if (!password) {
    errors.password = 'كلمة المرور مطلوبة';
  } else if (!isValidPassword(password)) {
    errors.password = 'كلمة المرور يجب أن تكون 6 أحرف على الأقل';
  }

  return errors;
};

export const validateRegisterForm = (email, password, username, phone) => {
  const errors = {};

  if (!email) {
    errors.email = 'البريد الإلكتروني مطلوب';
  } else if (!isValidEmail(email)) {
    errors.email = 'البريد الإلكتروني غير صحيح';
  }

  if (!password) {
    errors.password = 'كلمة المرور مطلوبة';
  } else if (!isValidPassword(password)) {
    errors.password = 'كلمة المرور يجب أن تكون 6 أحرف على الأقل';
  }

  if (!username) {
    errors.username = 'اسم المستخدم مطلوب';
  } else if (!isValidUsername(username)) {
    errors.username = 'اسم المستخدم يجب أن يكون 3-20 حرف/رقم';
  }

  if (!phone) {
    errors.phone = 'رقم الهاتف مطلوب';
  } else if (!isValidPhone(phone)) {
    errors.phone = 'رقم الهاتف غير صحيح';
  }

  return errors;
};

export const LoginLocators = {
  android: {
    tabLogin: '~Login',
    inputEmail: '~input-email',
    inputPassword: '~input-password',
    btnSubmitLogin: '~button-LOGIN',
    errorMessage: '//*[@text="Please enter a valid email address"]',
    alertTitle: '//*[@text="Success"]',
    alertOkButton: '//*[@text="OK"]',
  },
  ios: {
    tabLogin: '~Login',
    inputEmail: '~input-email',
    inputPassword: '~input-password',
    btnSubmitLogin: '~button-LOGIN',
    errorMessage:
      '-ios predicate string:type == "XCUIElementTypeStaticText" AND name == "Please enter a valid email address"',
    alertTitle:
      '-ios predicate string:type == "XCUIElementTypeStaticText" AND name == "Success"',
    alertOkButton: '~OK',
  },
} as const

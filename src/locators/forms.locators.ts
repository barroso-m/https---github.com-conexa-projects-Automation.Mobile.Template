export const FormsLocators = {
  android: {
    tabForms: '~Forms',
    inputText: '~text-input',
    textResult: '~input-text-result',
    switchToggle: '~switch',
    switchResult: '~switch-text',
    dropdown: '~Dropdown',
    dropdownOptionByText: (text: string) =>
      `//android.widget.CheckedTextView[@text="${text}"]`,
    dropdownSelectedByText: (text: string) => `//*[@text="${text}"]`,
  },
  ios: {
    tabForms: '~Forms',
    inputText: '~text-input',
    textResult: '~input-text-result',
    switchToggle: '~switch',
    switchResult: '~switch-text',
    dropdown: '~Dropdown',
    dropdownOptionByText: (text: string) =>
      `-ios predicate string:type == "XCUIElementTypeStaticText" AND name == "${text}"`,
    dropdownSelectedByText: (text: string) =>
      `-ios predicate string:type == "XCUIElementTypeStaticText" AND name == "${text}"`,
  },
} as const

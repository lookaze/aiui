import { registerComponent } from '../core/registry'

// Layout
import AiRow from './layout/AiRow.vue'
import AiColumn from './layout/AiColumn.vue'
import AiGrid from './layout/AiGrid.vue'

// Display
import AiText from './display/AiText.vue'
import AiNumber from './display/AiNumber.vue'
import AiCurrency from './display/AiCurrency.vue'
import AiDate from './display/AiDate.vue'
import AiBoolean from './display/AiBoolean.vue'
import AiRange from './display/AiRange.vue'
import AiSelection from './display/AiSelection.vue'
import AiFilePreview from './display/AiFilePreview.vue'

// Input
import AiTextInput from './input/AiTextInput.vue'
import AiNumberInput from './input/AiNumberInput.vue'
import AiCurrencyInput from './input/AiCurrencyInput.vue'
import AiDatePicker from './input/AiDatePicker.vue'
import AiRangeSlider from './input/AiRangeSlider.vue'
import AiSelect from './input/AiSelect.vue'
import AiToggle from './input/AiToggle.vue'
import AiCheckbox from './input/AiCheckbox.vue'
import AiFileUpload from './input/AiFileUpload.vue'
import AiButton from './input/AiButton.vue'

// Container
import AiCard from './container/AiCard.vue'
import AiTabs from './container/AiTabs.vue'
import AiModal from './container/AiModal.vue'

export function registerAllComponents() {
  // Layout
  registerComponent('Row', AiRow)
  registerComponent('Column', AiColumn)
  registerComponent('Grid', AiGrid)

  // Display
  registerComponent('Text', AiText)
  registerComponent('Number', AiNumber)
  registerComponent('Currency', AiCurrency)
  registerComponent('Date', AiDate)
  registerComponent('Boolean', AiBoolean)
  registerComponent('Range', AiRange)
  registerComponent('Selection', AiSelection)
  registerComponent('FilePreview', AiFilePreview)

  // Input
  registerComponent('TextInput', AiTextInput)
  registerComponent('NumberInput', AiNumberInput)
  registerComponent('CurrencyInput', AiCurrencyInput)
  registerComponent('DatePicker', AiDatePicker)
  registerComponent('RangeSlider', AiRangeSlider)
  registerComponent('Select', AiSelect)
  registerComponent('Toggle', AiToggle)
  registerComponent('Checkbox', AiCheckbox)
  registerComponent('FileUpload', AiFileUpload)
  registerComponent('Button', AiButton)

  // Container
  registerComponent('Card', AiCard)
  registerComponent('Tabs', AiTabs)
  registerComponent('Modal', AiModal)
}

import { Component } from '@angular/core';
import { HlmFieldImports } from '@bigso/ui';
import { HlmTextareaImports } from '@bigso/ui';

@Component({
	selector: 'spartan-field-textarea-preview',
	imports: [HlmFieldImports, HlmTextareaImports],
	host: {
		class: 'w-full max-w-md',
	},
	template: `
		<fieldset hlmFieldSet>
			<div hlmFieldGroup>
				<div hlmField>
					<label hlmFieldLabel for="field-textarea-preview-firstname">Feedback</label>
					<textarea
						hlmTextarea
						id="field-textarea-preview-firstname"
						placeholder="Your feedback helps us improve..."
					></textarea>
					<p hlmFieldDescription>Share your thoughts about our service.</p>
				</div>
			</div>
		</fieldset>
	`,
})
export class FieldTextareaPreview {}

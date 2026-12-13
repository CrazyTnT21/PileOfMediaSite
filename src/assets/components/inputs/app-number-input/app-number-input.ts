import {AppInput} from "../app-input/app-input";
import css from "./app-number-input.css" with {type: "inline"};
import {AttributeValue, setOrRemoveAttribute} from "../common";
import {observedAttributes} from "../../../element-lifecycle";

const numberInputTag = "app-number-input" as const;
export type NumberInputTag = typeof numberInputTag;

const attributes = {
  ...AppInput["observedAttributesMap"],
  "min": minAttribute,
  "max": maxAttribute,
} as const; // TODO: No warning about overriding existing attributes

export class AppNumberInput extends observedAttributes(AppInput, attributes)
{
  public constructor()
  {
    super();
    this.elements.input.type = "number";
  }

  protected override styleCSS(): string
  {
    return css;
  }

  public override get value(): number | null | undefined
  {
    const {input} = this.elements;
    const value = input.value || null;
    let numberValue: number | null = null;
    if (value)
      numberValue = Number(value);
    if (numberValue && isNaN(numberValue))
      return null;
    return numberValue;
  }

  public override set value(value: number | null | undefined)
  {
    const {input} = this.elements;
    input.value = value?.toString() ?? "";
  }

  public static override define(): void
  {
    if (customElements.get(numberInputTag))
      return;
    customElements.define(numberInputTag, AppNumberInput);
  }
}

AppNumberInput.define();

function minAttribute(element: AppNumberInput, value: AttributeValue): void
{
  const {input} = element["elements"];
  setOrRemoveAttribute(input, "min", value);
}

function maxAttribute(element: AppNumberInput, value: AttributeValue): void
{
  const {input} = element["elements"];
  setOrRemoveAttribute(input, "max", value);
}

import {unsafeObjectKeys} from "./unsafe-object-keys";
import {AttributeValue} from "./components/inputs/common";

export type ConnectedAndAttributesLifecycle<Attributes> =
  ConnectedLifecycle
  & AttributeChangedLifecycle<Attributes>;

export interface ConnectedLifecycle
{
  /**
   * Called each time the element is added to the document.
   *
   * [MDN reference](https://developer.mozilla.org/en-US/docs/Web/API/Web_components/Using_custom_elements#custom_element_lifecycle_callbacks)
   */
  connectedCallback(): Promise<void>
}

export interface DisconnectedLifecycle
{
  /**
   * Called each time the element is removed from the document.
   *
   * [MDN reference](https://developer.mozilla.org/en-US/docs/Web/API/Web_components/Using_custom_elements#custom_element_lifecycle_callbacks)
   */
  disconnectedCallback(): Promise<void>
}

export interface AttributeChangedLifecycle<Attributes>
{
  /**
   * Called when attributes are changed, added, removed, or replaced.
   *
   * [MDN reference](https://developer.mozilla.org/en-US/docs/Web/API/Web_components/Using_custom_elements#responding_to_attribute_changes)
   */
  attributeChangedCallback(name: Attributes, oldValue: string | null, newValue: string | null): Promise<void>
}

/**
 * [MDN Reference](https://developer.mozilla.org/en-US/docs/Web/API/Web_components/Using_custom_elements#responding_to_attribute_changes)
 */
export function observedAttributes<Self, Base extends new (...args: any[]) => any, Keys, Map extends {
  [key in keyof Keys]: (element: Self, value: AttributeValue, oldValue?: AttributeValue) => void
}>(base: Base, attributeMap: Map): typeof returnClass
{
  // noinspection UnnecessaryLocalVariableJS
  const returnClass = class extends base
  {
    protected static readonly observedAttributesMap = attributeMap;
    public static readonly observedAttributes = unsafeObjectKeys(attributeMap);
  };
  return returnClass
}

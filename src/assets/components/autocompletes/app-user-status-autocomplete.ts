import {AppAutocomplete, appAutocompleteTexts} from "./app-autocomplete/app-autocomplete";
import {UserStatus} from "../../openapi/user-status";
import {Observer} from "../../observer";
import {unsafeObjectKeys} from "../../unsafe-object-keys";
import {indexArray} from "../inputs/common";

export const appUserStatusAutocompleteTexts = {
  ...appAutocompleteTexts,
  userStatus: "Status",
  notStarted: "Not started",
  ongoing: "Ongoing",
  paused: "Paused",
  finished: "Finished"
}

const userStatusAutocompleteTag = "app-user-status-autocomplete"
export type AppUserStatusAutocompleteTag = typeof userStatusAutocompleteTag;

export class AppUserStatusAutocomplete extends AppAutocomplete<UserStatus>
{
  public override readonly texts = new Observer(appUserStatusAutocompleteTexts);

  //TODO translate
  private readonly valueMapping = new Observer({
    "NotStarted": this.texts.get("notStarted"),
    "Ongoing": this.texts.get("ongoing"),
    "Paused": this.texts.get("paused"),
    "Finished": this.texts.get("finished")
  });

  public constructor()
  {
    super();
    this.texts.addListener("userStatus", (value) => this.label = value);
    this.matchLabelText("NotStarted", "notStarted");
    this.matchLabelText("Ongoing", "ongoing");
    this.matchLabelText("Paused", "paused");
    this.matchLabelText("Finished", "finished");
  }

  /**
   * Called each time the element is added to the document.
   *
   * [MDN reference](https://developer.mozilla.org/en-US/docs/Web/API/Web_components/Using_custom_elements#custom_element_lifecycle_callbacks)
   */
  protected override async connectedCallback(): Promise<void>
  {
    this.label = this.label || this.texts.get("userStatus");
    await super.connectedCallback();
  }

  public override async* searchItems(): AsyncGenerator<UserStatus[]>
  {
    yield unsafeObjectKeys(this.valueMapping.object());
  }

  protected override async* loadItems(): AsyncGenerator<UserStatus[]>
  {
    yield unsafeObjectKeys(this.valueMapping.object());
  }

  private matchLabelText(key: UserStatus, textKey: keyof typeof appUserStatusAutocompleteTexts): void
  {
    this.texts.addListener(textKey, (value) => this.valueMapping.set(key, value));
    this.valueMapping.addListener(key, (value) =>
    {
      const dataElement = this.getDataElementByValue(key);
      if (dataElement != null)
      {
        dataElement.innerText = value;
      }
      if (super.value == key)
        this.elements.input.value = value;
    });
  }

  public static override define(): void
  {
    if (customElements.get(userStatusAutocompleteTag))
      return;
    customElements.define(userStatusAutocompleteTag, AppUserStatusAutocomplete);
  }

  public override itemValue(item: UserStatus): any
  {
    return item;
  }

  public override itemLabel(item: UserStatus): string | null
  {
    return this.valueMapping.get(item);
  }

  private getDataElementByValue(value: UserStatus): HTMLDataElement | null
  {
    return [...this.elements.items.children]
      .map((x): HTMLDataElement | null =>
        {
          const dataElement = (<HTMLDataElement>indexArray(x.children, 0).unwrap());
          if (dataElement.value == value)
            return dataElement;
          return null
        }
      )
      .filter(x => x)[0] ?? null;
  }
}

AppUserStatusAutocomplete.define();


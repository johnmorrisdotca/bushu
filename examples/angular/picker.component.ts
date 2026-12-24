import { type AfterViewInit, Component, type ElementRef, type OnDestroy, ViewChild } from "@angular/core";
import { loadBushuData, mountBushu } from "@johnmorrisdotca/bushu/picker";

@Component({
  selector: "app-picker",
  template: `<div #box style="max-width: 480px"></div>`,
})
export class PickerComponent implements AfterViewInit, OnDestroy {
  @ViewChild("box") box!: ElementRef<HTMLDivElement>;
  private mounted?: ReturnType<typeof mountBushu>;
  private gone = false;

  async ngAfterViewInit() {
    const data = await loadBushuData();
    if (!this.gone)
      this.mounted = mountBushu(this.box.nativeElement, { ...data, chosen: ["日", "月"], language: "en" });
  }

  ngOnDestroy() {
    this.gone = true;
    this.mounted?.destroy();
  }
}

import "@angular/compiler";
import { provideZonelessChangeDetection } from "@angular/core";
import { bootstrapApplication } from "@angular/platform-browser";
import { PickerComponent } from "./picker.component";

void bootstrapApplication(PickerComponent, { providers: [provideZonelessChangeDetection()] });

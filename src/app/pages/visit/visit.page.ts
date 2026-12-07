import {afterNextRender,Component,DestroyRef,ElementRef,inject,Injector,OnInit,signal,ViewChild,} from '@angular/core';
import { FormGroup, NonNullableFormBuilder, Validators } from '@angular/forms';
import { stringValidators } from '../../validators/string-validator';
import { RestService } from '../../services/rest.service';
import { Visit, VisitResponse } from '../../types/visit.types';
import { CustomFieldsService } from '../../services/custom-fields.service';
import { CustomField,Option} from '../../types/custom-fields.types';
import { Visitor} from '../../types/visitors.types';
import { environment } from '../../../environments/environment';
import { Router } from '@angular/router';
import  SignaturePad from 'signature_pad';
import { AlertService } from '../../services/alert.service';
import { LoaderService } from '../../services/loader.service';
import { FormStepService } from '../../services/form-step.service';
import {VisitorService} from '../../services/visitor.service';
import { SiteContextService } from '../../services/site-context.service';
import {VisitSuccessService} from '../../services/visit-success.service';

@Component({
  selector: 'app-visit',
  templateUrl: './visit.page.html',
  styleUrls: ['./visit.page.scss'],
})
export class VisitPage implements OnInit {
  @ViewChild('canvas') canvas!: ElementRef<HTMLCanvasElement>;
  private signaturePad!: SignaturePad;
  formGroup!: FormGroup;
  visits!: Visit[];
  customFields!: CustomField[]|null;
  signaturePadError: string = 'La firma no puede estar vacía.';
  hasSignature = signal<boolean>(false);
  savedSignature!: string|null;
  visitor = signal<Visitor|null>(null);
  loader = inject(LoaderService);
  stepService = inject(FormStepService);
  visitorService = inject(VisitorService);
  siteContextService = inject(SiteContextService);
  visitSuccessSrv = inject(VisitSuccessService);

  constructor(
    protected restService: RestService,
    protected customFieldsService: CustomFieldsService,
    protected router: Router,
    protected fb: NonNullableFormBuilder,
    protected injector: Injector,
    protected alertService: AlertService,
    protected destroyRef: DestroyRef,
  ) {
    this.formGroup = fb.group({
      step1: this.fb.group({
        username: ['', stringValidators(true, 1, 100)],
        surname: ['', stringValidators(true, 1, 100)],
        license_plate: [
          '',
          stringValidators(
            true,
            1,
            11,
            Validators.pattern(
              /^(?=[A-Za-z0-9]*[A-Za-z])(?=[A-Za-z0-9]*[0-9])[A-Za-z]{0,3}[0-9]{4,5}[A-Za-z]{0,3}$/,
            ),
          ),
        ],
        reason: ['', Validators.required],
        other_reason: [''],
        company: ['', stringValidators(false, 1, 100)],
      }),
      step2: this.fb.group({
        rgpd:         [false, Validators.requiredTrue],
        checkedData:  [false, Validators.requiredTrue],
      }),
    });
  }

  ngOnInit() {
    this.setCustomFieldsData();
    this.setVisitorData();
  }

  async onSubmit() {
    this.formGroup.markAllAsTouched();
    if (this.formGroup.invalid) {
      return;
    }

    if (this.signaturePad.isEmpty()) {
      this.hasSignature.set(false);
      return;
    }

    if (this.formGroup.valid) {
      const siteId = this.siteContextService.getSite()?.id;
      if (!siteId) {
        this.alertService.presentAlert(
          'No se pudo determinar el sitio de la visita. Vuelve a abrir el enlace del QR.',
          'error',
        );
        return;
      }

      const formData = this.prepareFormData();
      const url = `${environment.apiUrl}/visits/create`;

      this.loader.show('Guardando...');

      this.restService.post<VisitResponse>(url, formData, true, { id: siteId }).subscribe({
        next: (res) => {
          // reseteo todo menos username,surname
          this.formGroup.reset({
            step1: {
              username: this.visitor()?.username,
              surname: this.visitor()?.surname,
            },
          });
          this.clear();
          this.visitSuccessSrv.setVisitDate(res.data.created_at);
          // para mostrar a paxina solo cando se faga submit exitoso do form.
          this.visitSuccessSrv.showPage = true;
          this.router.navigate(['/visit-success'], {
            queryParams: { id: siteId },
          });
        },
        error: (error) => {
          this.loader.stop();
            this.alertService.presentAlert(error?.error?.message, 'error');
        },
        complete: () => {
          this.loader.stop();
        },
      });
    }
  }

  prepareFormData(): FormData {
    let formData = new FormData();

    // Xunto os dous form group
    const data = Object.assign(
      this?.step1?.value,
      this?.step2?.value,
    ) as Record<string, string>;

    // Meto as propiedades no formdata
    Object.entries(data).forEach(([key, value]) => {
      // añado os campos ao formdata
      formData.append(key, value);
    });

    // Añado date e a imagen da firma
    formData.append(
      'signature',
      this.getBlob(),
      `signature_${this.username?.value || 'unknown'}_${this.surname?.value || 'unknown'}.jpg`,
    );

    const date = Math.floor(Date.now() / 1000);
    formData.append('date', String(date));

    //Si other_reason ten un valor, metoo en reason e despois borro other reason (reason e o que espera o backend)
    const other_reason = formData.get('other_reason') as string;
    if (other_reason != '') {
      formData.set('reason', other_reason);
    }

    const $rgpd = formData.get('rgpd') == 'true' ? '1' : '0';
    formData.set('rgpd', $rgpd);

    formData.delete('other_reason');
    formData.delete('checkedData');

    return formData;
  }

  // Relacionado co canvas de firma
  clear(): void {
    this.signaturePad.clear();
    this.savedSignature = null;
    this.hasSignature.set(false);
  }

  getBlob(): Blob {
    const base64 = this.signaturePad.toDataURL('image/png');
    const blob = this.dataURLtoBlob(base64);

    return blob;
  }

  dataURLtoBlob(dataURL: string): Blob {
    const arr = dataURL.split(',');
    const mime = arr[0].match(/:(.*?);/)![1];
    const bstr = atob(arr[1]);

    const u8arr = new Uint8Array(bstr.length);

    for (let i = 0; i < bstr.length; i++) {
      u8arr[i] = bstr.charCodeAt(i);
    }

    return new Blob([u8arr], { type: mime });
  }

  /**
   * Siguiente paso, revision dos datos + firma
   */
  nextStep() {
    const step1 = this.formGroup.get('step1');

    step1?.markAllAsTouched();

    if (step1?.invalid) {
      return;
    }

    // siguiente paso do formulario
    this.stepService.next();

    afterNextRender(
      () => {
        if (this.canvas) {
          this.signaturePad = new SignaturePad(this.canvas.nativeElement, {
            minWidth: 0.5,
            maxWidth: 1,
            velocityFilterWeight: 0.7,
            penColor: 'black',
          });

          if(this.savedSignature) {
            this.signaturePad.fromDataURL(this.savedSignature);
          }

          this.signaturePad.addEventListener('endStroke', () => {
            this.hasSignature.set(!this.signaturePad.isEmpty());
          });

          this.savedSignature = this.signaturePad.toDataURL();
        }
      },
      { injector: this.injector },
    );
  }

  previousStep() {
    if (this.signaturePad && !this.signaturePad.isEmpty()) {
      this.savedSignature = this.signaturePad.toDataURL();
    }

    this.stepService.previous();
  }

  onReasonChange(event: Event) {
    const select = event.target as HTMLSelectElement;

    const reasonControl = this.formGroup.get('reason');

    if (select.value == 'outros') {
      reasonControl?.clearValidators(); // limpo validadores
      reasonControl?.updateValueAndValidity();

      // Añado o outro control, o input text.
      this.formGroup.setValidators([Validators.required]);
    } else {
      reasonControl?.setValidators([Validators.required]);
      const otherReason = this.formGroup.get('other_reason');

      otherReason?.clearValidators();
      reasonControl?.updateValueAndValidity();
    }
  }

  
  // SETTERS

  @ViewChild('canvas')
  set canvasRef(canvas: ElementRef<HTMLCanvasElement> | undefined) {
    if (!canvas) return;

    const element = canvas.nativeElement;

    // Ajustar dimensiones del canvas
    const ratio = Math.max(window.devicePixelRatio || 1, 1);

    element.width = element.offsetWidth * ratio;
    element.height = element.offsetHeight * ratio;

    const ctx = element.getContext('2d');
    ctx?.scale(ratio, ratio);

    this.signaturePad = new SignaturePad(element, {
        minWidth: 0.5,
        maxWidth: 1,
        velocityFilterWeight: 0.7,
        penColor: 'blue',
      });

    // Restaurar firma
    if (this.savedSignature) {
      this.signaturePad.fromDataURL(this.savedSignature, {
        width: element.offsetWidth,
        height: element.offsetHeight
      });
    }
  }
  
  setVisitorData() {

    this.visitor.set(this.visitorService.get());

    this.formGroup.get('step1.username')?.setValue(this.visitor()?.username);
    this.formGroup.get('step1.surname')?.setValue(this.visitor()?.surname);
  }

  setCustomFieldsData() {
    this.customFields = this.customFieldsService.get();    
    this.customFieldsService.setValidators(this.customFields, this.formGroup, this.fb);
  }

  // Getters

  getCfSelect(options: Option[], optionSelected: string) {
    const opt = options.find((option) => option.id == optionSelected);
    return opt?.name;
  }

  get license_plate() {
    return this.formGroup.get('step1')?.get('license_plate');
  }

  get surname() {
    return this.formGroup.get('step1')?.get('surname');
  }

  get username() {
    return this.formGroup.get('step1')?.get('username');
  }

  get reason() {
    return this.formGroup.get('step1')?.get('reason');
  }

  get other_reason() {
    return this.formGroup.get('step1')?.get('other_reason');
  }

  get company() {
    return this.formGroup.get('step1')?.get('company');
  }

  get signature() {
    return this.formGroup.get('step2')?.get('signature');
  }

  get rgpd() {
    return this.formGroup.get('step2')?.get('rgpd');
  }

  get checkedData() {
    return this.formGroup.get('step2')?.get('checkedData');
  }

  get step1() {
    return this.formGroup.get('step1');
  }

  get step2() {
    return this.formGroup.get('step2');
  }
}

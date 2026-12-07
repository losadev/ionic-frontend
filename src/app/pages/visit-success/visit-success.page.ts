import {afterNextRender,Component,inject,OnInit,signal} from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import {VisitSuccessService} from '../../services/visit-success.service';
import {FormStepService} from '../../services/form-step.service';
import {VisitorService} from '../../services/visitor.service';
import {Visitor} from '../../types/visitors.types';

@Component({
  selector: 'app-visit-success',
  templateUrl: './visit-success.page.html',
  styleUrls: ['./visit-success.page.scss'],
})
export class VisitSuccessPage implements OnInit {

  count = signal(3);
  stepService = inject(FormStepService);
  visitor!: Visitor|null;
  visitDate!: string;
  visitSuccessSrv = inject(VisitSuccessService);

  constructor(
    protected router: Router,
    protected route: ActivatedRoute,
    protected visitorService: VisitorService,
  ) {
    afterNextRender(() => {
      const interval = setInterval(() => {

        if (this.count() <= 1) {

          clearInterval(interval);
          this.stepService.previous();
          const id = this.route.snapshot.queryParamMap.get('id');

          this.router.navigate(['/'], {
            queryParams: id ? { id } : undefined,
          }).then(() => {
            window.location.reload();
          });

          return;

        }

        this.count.update(value => value - 1);

      }, 1000);
    });
  }

  ngOnInit() {
    this.visitor = this.visitorService.get();
    this.visitDate = this.visitSuccessSrv.getVisitDate();
  }
}

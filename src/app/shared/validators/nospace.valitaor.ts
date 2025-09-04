import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';
import * as moment from 'moment';

export class NoSpacevalidator {
  static nospace(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      let val: string = control.value;

      if (!val) {
        return null;
      }
      if (val.includes(' ')) {
        return {
          NoSpaceError: 'UserName Not Allow Space Between characotrs',
        };
      } else {
        return null;
      }
    };
  }

  static phonevalid(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      let val = control.value;

      if (!val) {
        return null;
      }

      let regexp = /^[6-9]\d{9}$/;

      let valid = regexp.test(val);

      if (valid) {
        return null;
      } else {
        return {
          phoneError: `Contact Should be start from 6-9 and atleast 10 charactor.`,
        };
      }
    };
  }

  static dataofbrithvalidator(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      let val = control.value;
      console.log(val);

      let DOB = moment(val, 'YYYY--MM--DD');
      console.log(DOB);

      let Today = moment();
      console.log(Today);

      let diff = Today.diff(DOB, 'years');
      console.log(diff);

      if (diff >= 21) {
        return null;
      } else {
        return { ErrorofDOB: 'You age should 21 year old' };
      }
    };
  }
}

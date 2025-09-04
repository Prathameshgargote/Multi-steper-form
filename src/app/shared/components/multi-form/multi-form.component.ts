import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { NoSpacevalidator } from '../../validators/nospace.valitaor';
import { validateVerticalPosition } from '@angular/cdk/overlay';
import { CustomRegex } from '../../validators/regualr.expression';
import { COUNTRIES_META_DATA } from '../../consts/cuntry';
import { StateService } from '../../services/state.service';
import { state } from '@angular/animations';
import { filter, map, mergeMap } from 'rxjs';

@Component({
  selector: 'app-multi-form',
  templateUrl: './multi-form.component.html',
  styleUrls: ['./multi-form.component.scss'],
})
export class MultiFormComponent implements OnInit {
  personaldetailForm!: FormGroup;
  documentuplodform!: FormGroup;
  AddressDetail!: FormGroup;
  selectedFileName: string = '';
  stateArrparemrent: Array<any> = [];

  StateArr: Array<any> = []
  // CountryArr:Array<any>=COUNTRY_META_DATA
  CountryArr: Array<any> = COUNTRIES_META_DATA;

  constructor(private _fb: FormBuilder,
    private _stateservice: StateService
  ) {
    this.personaldetailForm = this._fb.group({
      firstname: [
        '',
        [
          Validators.required,
          Validators.maxLength(12),
          NoSpacevalidator.nospace(),
        ],
      ],
      lastname: [
        '',
        [
          Validators.required,
          Validators.maxLength(12),
          NoSpacevalidator.nospace(),
        ],
      ],
      email: ['', [Validators.required, Validators.pattern(CustomRegex.email)]],
      contact: ['', [Validators.required, NoSpacevalidator.phonevalid()]],
      gender: ['', [Validators.required]],
      marritalstatus: ['', [Validators.required]],
      dob: ['', [Validators.required, NoSpacevalidator.dataofbrithvalidator()]],
    });

    this.documentuplodform = this._fb.group({
      pancard: [
        '',
        [Validators.required, Validators.pattern(CustomRegex.Pancard)],
      ],
      adhar: ['', [Validators.required, Validators.pattern(CustomRegex.Adhar)]],
      panFile: ['', [Validators.required]],
    });

    this.AddressDetail = this._fb.group({
      currentAddress: this._fb.group({
        addressline1: ['', [Validators.required]],
        addressline2: ['', [Validators.required]],
        country: ['', Validators.required],
        state: [{ value: null, disabled: true }, [Validators.required]],
        city: ['', [Validators.required]],
        pincode: ['', [Validators.required,Validators.maxLength(6),Validators.minLength(6)]],
      }),
      permenattAddress: this._fb.group({
        addressline1: ['', [Validators.required]],
        addressline2: ['', [Validators.required]],
        country: ['', Validators.required],
        state: [null, [Validators.required]],
        city: ['', [Validators.required]],
        pincode: ['', [Validators.required]],
      }),
      isAddsame: [{ value: null, disabled: true }]
    });
  }

  ngOnInit(): void {
    this.fetchAllstate()
    this.patchAdress()
    this.isAddsameHandaler()
    this.fetchAllstateforparmrnt()
  }


  fetchAllstate() {
    this.AddressDetail.get('currentAddress.country')?.valueChanges.subscribe(country => {
      this._stateservice.fetchsateBycountry(country.Country).subscribe(res => {
        console.log(res);
        this.StateArr = res
        this.AddressDetail.get('currentAddress.state')?.enable()
        this.AddressDetail.get('currentAddress.state')?.patchValue(this.StateArr[0].name)
      })
    })
  }

  fetchAllstateforparmrnt() {
    this.AddressDetail.get('permenattAddress.country')?.valueChanges.subscribe(country => {
      this._stateservice.fetchsateBycountry(country.Country).subscribe(res => {
        console.log(res);
        this.stateArrparemrent = res
        this.AddressDetail.get('permenattAddress.state')?.enable()
        this.AddressDetail.get('permenattAddress.state')?.patchValue(this.stateArrparemrent[0].name)
      })
    })
  }

  isAddsameHandaler() {
    this.AddressDetail.get('isAddsame')?.valueChanges.subscribe(res => {
      if (res) {
        let currentAddressval = this.AddressDetail.get('currentAddress')?.value
        this.AddressDetail.get('permenattAddress')?.patchValue(currentAddressval)
        this.AddressDetail.get('permenattAddress')?.disable()
      }else{
         this.AddressDetail.get('permenattAddress')?.reset()
         this.AddressDetail.get('permenattAddress')?.enable()
      }
    })
  }

  patchAdress() {
    this.AddressDetail.get('currentAddress')?.valueChanges.subscribe(res => {
      if (this.AddressDetail.get('currentAddress')?.valid) {
        this.AddressDetail.get('isAddsame')?.enable()
      } else {
        this.AddressDetail.get('isAddsame')?.disable()
      }
    })
  }


  onpersonal() {
    console.log(this.personaldetailForm.value);
  }

  get p() {
    return this.personaldetailForm.controls;
  }
  get d() {
    return this.documentuplodform.controls;
  }
   get a() {
    return (this.AddressDetail.get('currentAddress') as FormGroup)?.controls;
  }




  // onFileChange(eve: any) {
  //   const file = eve.target.files[0];
  //   const filesize = file.size;
  //   const maxsize = 10 * 1024 * 1024;

  //   console.log(file);
  //   console.log(filesize);

  //   if (filesize > maxsize) {
  //     this.d['panFile'].setErrors({
  //       sizeError: 'File must be less than 2MB',
  //     });
  //   } else {
  //     this.d['panFile'].patchValue({ panFile: { file } });
  //     this.selectedFileName = file.name;
  //   }
  // }

  onFileChange(event: any): void {
    const file: File = event.target.files[0];
    console.log(file);

    const maxSizeInMB = 2;

    if (!file) return;

    // Validate file size
    const fileSizeInMB = file.size / (1024 * 1024);
    if (fileSizeInMB > maxSizeInMB) {
      this.documentuplodform.get('panFile')?.setErrors({
        sizeError: `File size should be less than ${maxSizeInMB} MB`,
      });
      return;
    }

    this.selectedFileName = file.name;

    this.convertFileToBase64(file).then((base64: string) => {
      this.documentuplodform.patchValue({
        panFile: this.selectedFileName,
      });
    });
  }

  // Utility to convert file to Base64
  convertFileToBase64(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = reject;
    });
  }

  ondetailAdd() {
    console.log(this.documentuplodform.value);
  }
}

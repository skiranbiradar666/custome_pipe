import { Directive, ElementRef, HostListener, OnInit, Renderer2 } from "@angular/core";



@Directive({
    selector : '[lowerCase]'
})
export class LowerCaseDirective implements OnInit{

         constructor(private _eleRef : ElementRef,
        private _renderer : Renderer2
    ){

    }

    //  @HostListener('keyup')
    // onSearch(){
    //    let val = (this._renderer.selectRootElement(this._eleRef.nativeElement).value as string ).toLocaleLowerCase()

    //    this._renderer.selectRootElement(this._eleRef.nativeElement).value = val
    // }

    @HostListener('keyup', ['$event'])
    onSearch(eve : Event){
        let val = (eve.target as HTMLInputElement).value.toLocaleLowerCase()
        console.log(val);
        (eve.target as HTMLInputElement).value = val
    }

    ngOnInit(): void {
        
    }

   

}
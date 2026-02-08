import { Directive, ElementRef, Input, OnInit, Renderer2 } from "@angular/core";



@Directive({
    selector : '[basicCss]'
})
export class CssHilighterDirective implements OnInit{


    @Input() getClass : string = 'alert-info'
    constructor(private _eleRef : ElementRef,
        private _renderer : Renderer2
    ){

    }

    ngOnInit(): void {

        // this._eleRef.nativeElement.style.backgroundColor = 'orange'
        this._eleRef.nativeElement.style.padding = '25px'

        this._eleRef.nativeElement.classList.add(this.getClass)
        
    }
}
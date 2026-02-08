import { Directive, ElementRef, HostBinding, HostListener, Input, OnInit, Renderer2 } from "@angular/core";



@Directive({

    selector : '[cssHilighter]'

})
export class AdvanceCssHilighterDirective implements OnInit{

   @Input() defaultValue : string = 'yellowGreen'
    @Input() hoverColor !: string

    @HostBinding('style.backgroundColor')
    bgColor : string = this.defaultValue


    constructor(private _eleRef : ElementRef,
        private _renderer : Renderer2
    ){

    }

    ngOnInit(): void {

        this._renderer.setStyle(this._eleRef.nativeElement, "background-color", this.defaultValue)
        this._renderer.addClass(this._eleRef.nativeElement, "alert")
         this._renderer.addClass(this._eleRef.nativeElement, "alert-success")
        
    }

    @HostListener('mouseover')
    mouseHover(){
        // this._renderer.setStyle(this._eleRef.nativeElement, "background-color", 'orange')
        this.bgColor = this.hoverColor
        
    }

    @HostListener('mouseout')
    mouseout(){
        // this._renderer.setStyle(this._eleRef.nativeElement, "background-color", this.defaultValue)
        this.bgColor = this.defaultValue
    }


}
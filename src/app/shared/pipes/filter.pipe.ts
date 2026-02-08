import { Pipe, PipeTransform } from '@angular/core';
import { Iplayers } from '../model/player';

@Pipe({
  name: 'filter'
})
export class FilterPipe implements PipeTransform {

  transform(playresArr: Array<Iplayers>, searchValue : string): Array<Iplayers> {

    if(!searchValue){

      return playresArr
    }

    return playresArr.filter(p =>{
      return p.team.toLocaleLowerCase().includes(searchValue.toLocaleLowerCase())
    })
   
  }

}

export interface Inputsprox{
    label:string;
    value:number | string;
   placeholder?:string;
   className?: string;
    onChange:(value: string) => void;
}
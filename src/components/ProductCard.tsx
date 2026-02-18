type ProductCardProps = {
    neve: string,
    ara: number,
    ertekeles: number,
    kepLink: string
}
export default function ProductCard( { neve, ara, ertekeles, kepLink } : ProductCardProps ){
    return (
        <div>
          Termék neve: {neve} <br/>
          Termék ára: {Math.round ( ara * 318.91 )} Ft <br/>
          Értékelés: {ertekeles} <br/>
          <img src={kepLink} alt={neve}  
          width={100}
          />
        </div>
    )
}
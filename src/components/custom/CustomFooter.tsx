
interface Props {
    title: string,
    description: string;
}

const CustomFooter = ({ title, description }: Props) => {
    return (
        <footer className="bg-background/95 border-t border-border mt-16 py-8 rounded-t-2xl" >
            <div className="container mx-auto px-4 text-center">
                <h3 className="font-display text-2xl text-gradient mb-2">{title}</h3>
                <p className="text-muted-foreground text-sm">
                    {description}
                </p>
            </div>
        </footer>
    )
}

export default CustomFooter

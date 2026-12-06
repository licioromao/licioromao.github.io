# This file was generated, do not modify it. # hide
#hideall
using Bibliography
include(joinpath(dirname(@__DIR__), "aux-code", "scripts.jl"))
papers = generate_bib(joinpath("_assets", "bibfiles", "mypapers.bib"))

for paper in papers
    if paper.category == :article
        println(paper.html)
    end
end
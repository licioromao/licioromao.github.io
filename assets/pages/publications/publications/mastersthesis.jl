# This file was generated, do not modify it. # hide
#hideall
for paper in papers
    if paper.category == :mastersthesis
        println(paper.html)
    end
end
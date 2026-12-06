# This file was generated, do not modify it. # hide
#hideall
for paper in papers
    if paper.category == :phdthesis
        println(paper.html)
    end
end
resource "aws_ecr_repository" "nlp_repo_fe" {
  name                 = "app-nlp-repo-fe"
  image_tag_mutability = "MUTABLE"

  image_scanning_configuration {
    scan_on_push = true
  }
}
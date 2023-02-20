resource "aws_vpc" "nlp_vpc_fe" {
  cidr_block           = "10.0.0.0/16"
  instance_tenancy     = "default"
  enable_dns_hostnames = true
}

resource "aws_subnet" "nlp_sn1_fe" {
  cidr_block              = "10.0.1.0/24"
  vpc_id                  = aws_vpc.nlp_vpc_fe.id
  availability_zone       = "us-east-1a"
  map_public_ip_on_launch = true
}

resource "aws_subnet" "nlp_sn2_fe" {
  cidr_block              = "10.0.2.0/24"
  vpc_id                  = aws_vpc.nlp_vpc_fe.id
  availability_zone       = "us-east-1b"
  map_public_ip_on_launch = true
}

resource "aws_security_group" "nlp_service_sg_fe" {
  vpc_id = aws_vpc.nlp_vpc_fe.id
  name = "app-nlp-service-sg-fe"
  ingress {
    from_port = 0
    to_port   = 0
    protocol  = "-1"
    # Only allowing traffic in from the load balancer security group
    security_groups = [aws_security_group.nlp_lb_sg_fe.id]
  }

  egress {
    from_port   = 0 # Allowing any incoming port
    to_port     = 0 # Allowing any outgoing port
    protocol    = "-1" # Allowing any outgoing protocol 
    cidr_blocks = ["0.0.0.0/0"] # Allowing traffic out to all IP addresses
  }
}

resource "aws_internet_gateway" "nlp_gw_fe" {
  vpc_id = aws_vpc.nlp_vpc_fe.id
}

resource "aws_route_table" "nlp_rt_fe" {
  vpc_id = aws_vpc.nlp_vpc_fe.id

  route {
    cidr_block = "0.0.0.0/0"
    gateway_id = aws_internet_gateway.nlp_gw_fe.id
  }

  route {
    ipv6_cidr_block = "::/0"
    gateway_id      = aws_internet_gateway.nlp_gw_fe.id
  }
}

resource "aws_route_table_association" "nlp_route1_fe" {
  route_table_id = aws_route_table.nlp_rt_fe.id
  subnet_id      = aws_subnet.nlp_sn1_fe.id
}

resource "aws_route_table_association" "nlp_route2_fe" {
  route_table_id = aws_route_table.nlp_rt_fe.id
  subnet_id      = aws_subnet.nlp_sn2_fe.id
}
